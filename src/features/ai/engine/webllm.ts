import { AI_CONFIG } from './model';
import { ModelProgress } from '../../../types';
import { SYSTEM_PROMPT } from './systemPrompt';
import { buildRelevantContext } from './context';

export function supportsWebGPU(): boolean {
  return typeof navigator !== 'undefined' && 'gpu' in navigator && !!navigator.gpu;
}

const LOCAL_MODEL_WASM_MAP: Record<string, string> = {
  'Qwen2.5-0.5B-Instruct-q4f16_1-MLC': 'Qwen2-0.5B-Instruct-q4f16_1_cs1k-webgpu.wasm',
  'SmolLM2-135M-Instruct-q0f16-MLC': 'SmolLM2-135M-Instruct-q0f16_cs1k-webgpu.wasm',
};

let engineInstance: any = null;
let currentModelId: string = '';
let pendingInitPromise: Promise<any> | null = null;

async function hasLocalBundle(modelId: string): Promise<boolean> {
  if (typeof window === 'undefined' || typeof fetch === 'undefined') return false;
  const wasmFile = LOCAL_MODEL_WASM_MAP[modelId];
  if (!wasmFile) return false;

  try {
    const [configRes, wasmRes] = await Promise.all([
      fetch(`/models/llm/${modelId}/resolve/main/mlc-chat-config.json`, { method: 'HEAD' }),
      fetch(`/models/llm/libs/${wasmFile}`, { method: 'HEAD' }),
    ]);
    const configType = configRes.headers.get('content-type') || '';
    const wasmType = wasmRes.headers.get('content-type') || '';
    return (
      configRes.ok &&
      wasmRes.ok &&
      configType.includes('application/json') &&
      !wasmType.includes('text/html')
    );
  } catch {
    return false;
  }
}

async function resolveAppConfig(webllm: any, modelId: string) {
  const localAvailable = await hasLocalBundle(modelId);
  if (!localAvailable || typeof window === 'undefined') {
    return {
      isLocalBundle: false,
      appConfig: {
        ...webllm.prebuiltAppConfig,
        cacheBackend: 'indexeddb',
      },
    };
  }

  const origin = window.location.origin;
  const wasmFile = LOCAL_MODEL_WASM_MAP[modelId];
  const prebuiltMatch = webllm.prebuiltAppConfig.model_list.find(
    (entry: any) => entry.model_id === modelId,
  );

  return {
    isLocalBundle: true,
    appConfig: {
      cacheBackend: 'indexeddb',
      model_list: [
        {
          ...(prebuiltMatch || {}),
          model: `${origin}/models/llm/${modelId}/resolve/main/`,
          model_id: modelId,
          model_lib: `${origin}/models/llm/libs/${wasmFile}`,
          vram_required_MB: prebuiltMatch?.vram_required_MB ?? 944.62,
          low_resource_required: true,
        },
      ],
    },
  };
}

export async function checkModelAvailability(): Promise<{
  cachedInBrowser: boolean;
  localBundled: boolean;
}> {
  if (typeof window === 'undefined') {
    return { cachedInBrowser: false, localBundled: false };
  }

  const modelId = AI_CONFIG.model;
  const localBundled = await hasLocalBundle(modelId);

  try {
    const webllm = await import('@mlc-ai/web-llm');
    const { appConfig } = await resolveAppConfig(webllm, modelId);
    const cachedInBrowser = await webllm.hasModelInCache(modelId, appConfig);
    return { cachedInBrowser, localBundled };
  } catch {
    return { cachedInBrowser: false, localBundled };
  }
}

export async function getOrInitWebLLMEngine(
  onProgress?: (progress: ModelProgress, source: 'local' | 'cache' | 'network') => void,
): Promise<any> {
  if (!supportsWebGPU()) {
    throw new Error(
      'WebGPU is not supported on this browser or hardware. Local browser AI requires WebGPU.',
    );
  }

  const modelId = AI_CONFIG.model;
  if (engineInstance && currentModelId === modelId) {
    return engineInstance;
  }

  if (pendingInitPromise) {
    return pendingInitPromise;
  }

  pendingInitPromise = (async () => {
    const webllm = await import('@mlc-ai/web-llm');
    const { appConfig, isLocalBundle } = await resolveAppConfig(webllm, modelId);
    let cachedInBrowser = false;
    try {
      cachedInBrowser = await webllm.hasModelInCache(modelId, appConfig);
    } catch {
      cachedInBrowser = false;
    }

    const initProgressCallback = (report: any) => {
      const progress = typeof report.progress === 'number' ? report.progress : 0;
      const text = report.text || 'Preparing local AI inference model...';
      const lower = text.toLowerCase();
      const source: 'local' | 'cache' | 'network' = isLocalBundle
        ? 'local'
        : cachedInBrowser || lower.includes('cache') || lower.includes('finish loading')
          ? 'cache'
          : 'network';

      onProgress?.({ progress, text }, source);
    };

    engineInstance = await webllm.CreateMLCEngine(modelId, {
      appConfig,
      initProgressCallback,
    });

    currentModelId = modelId;
    return engineInstance;
  })();

  try {
    return await pendingInitPromise;
  } finally {
    pendingInitPromise = null;
  }
}

export async function streamChatResponse(
  userQuery: string,
  history: Array<{ role: 'user' | 'assistant'; content: string }>,
  onChunk: (text: string) => void,
): Promise<string> {
  if (!engineInstance) {
    throw new Error('Local AI engine is not initialized.');
  }

  const contextInfo = buildRelevantContext(userQuery);
  const systemContent = `${SYSTEM_PROMPT}\n\nYAZHVEN COMPANY KNOWLEDGE CONTEXT:\n${contextInfo}`;

  const formattedMessages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
    { role: 'system', content: systemContent },
  ];

  const recentHistory = history.slice(-4);
  for (const msg of recentHistory) {
    formattedMessages.push({ role: msg.role, content: msg.content });
  }

  formattedMessages.push({ role: 'user', content: userQuery });

  const completion = await engineInstance.chatCompletion({
    messages: formattedMessages,
    temperature: AI_CONFIG.temperature,
    max_tokens: AI_CONFIG.maxTokens,
    top_p: AI_CONFIG.topP,
    repetition_penalty: AI_CONFIG.repetitionPenalty,
    stream: true,
  });

  let fullText = '';
  for await (const chunk of completion) {
    const delta = chunk.choices[0]?.delta?.content || '';
    fullText += delta;

    // Loop detection safeguard
    if (fullText.length > 80) {
      const words = fullText.split(/\s+/);
      if (words.length > 20) {
        const last10 = words.slice(-8).join(' ');
        const firstPart = words.slice(0, -8).join(' ');
        if (firstPart.includes(last10)) {
          break;
        }
      }
    }

    onChunk(fullText);
  }

  const cleanText = fullText.trim();
  onChunk(cleanText);
  return cleanText;
}

export function resetEngineState() {
  engineInstance = null;
  currentModelId = '';
  pendingInitPromise = null;
}
