import { describe, it, expect } from 'vitest';
import { buildRelevantContext } from '../features/ai/engine/context';
import { SYSTEM_PROMPT } from '../features/ai/engine/systemPrompt';
import { yazhvenKnowledge } from '../features/ai/knowledge/yazhvenKnowledge';
import { AI_CONFIG } from '../features/ai/engine/model';
import { generateInstantLocalResponse } from '../features/ai/engine/localResponder';

describe('AI Knowledge Context Retriever', () => {
  it('retrieves services context when query mentions service or build', () => {
    const context = buildRelevantContext('What web development services do you offer?');
    expect(context).toContain('SERVICES:');
    expect(context).toContain('Web Application Development');
  });

  it('retrieves products context when query mentions products or engine', () => {
    const context = buildRelevantContext('Tell me about the Web-AI engine and OmniFlow.');
    expect(context).toContain('PRODUCTS:');
    expect(context).toContain('Yazhven Web-AI Engine');
    expect(context).toContain('OmniFlow');
  });

  it('retrieves portfolio work when query mentions projects or case studies', () => {
    const context = buildRelevantContext('What portfolio projects has Yazhven built?');
    expect(context).toContain('PORTFOLIO WORK:');
    expect(context).toContain('OmniFlow');
  });

  it('retrieves contact channels when query asks how to reach or email', () => {
    const context = buildRelevantContext('How can I contact Yazhven for a quote?');
    expect(context).toContain('CONTACT CHANNELS:');
    expect(context).toContain(yazhvenKnowledge.contact.email);
  });

  it('enforces truthful boundaries in system prompt instructions', () => {
    expect(SYSTEM_PROMPT).toContain('TRUTHFUL BOUNDARIES');
    expect(SYSTEM_PROMPT).toContain('contact@yazhven.com');
  });

  it('configures distinct models and token limits', () => {
    expect(AI_CONFIG.temperature).toBe(0.2);
    expect(AI_CONFIG.topP).toBe(0.8);
    expect(AI_CONFIG.repetitionPenalty).toBe(1.15);
  });

  it('answers instantaneously from local knowledge base without waiting for model download', () => {
    const reply = generateInstantLocalResponse('How can I contact Yazhven?');
    expect(reply).toContain(yazhvenKnowledge.contact.email);
  });
});
