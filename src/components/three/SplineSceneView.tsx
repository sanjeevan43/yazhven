import React, { Component, Suspense, lazy, type ErrorInfo, type ReactNode } from 'react';
import { Box, ExternalLink } from 'lucide-react';

const LazySpline = lazy(() => import('@splinetool/react-spline'));

interface SplineErrorBoundaryProps {
  children: ReactNode;
  onReset: () => void;
}

interface SplineErrorBoundaryState {
  hasError: boolean;
}

class SplineErrorBoundary extends Component<SplineErrorBoundaryProps, SplineErrorBoundaryState> {
  state: SplineErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): SplineErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn('Spline scene load fallback triggered:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full min-h-[320px] w-full flex-col items-center justify-center rounded-lg border border-[#EAE0F5] bg-[#F8F4FF] p-6 text-center">
          <p className="text-sm font-bold text-[#251538]">Unable to load Spline scene URL</p>
          <p className="mt-1 text-xs text-[#6E607D]">
            Check that the URL points to a public <code className="text-[#7F00FF]">.splinecode</code> export.
          </p>
          <button
            type="button"
            onClick={() => {
              this.setState({ hasError: false });
              this.props.onReset();
            }}
            className="mt-4 rounded-md bg-[#7F00FF] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#3C2469]"
          >
            Switch Back to 3D Sculpture
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

interface SplineSceneViewProps {
  sceneUrl: string;
  onSwitchToSculpture: () => void;
}

/**
 * Lazy-loaded Spline 3D viewer for Yazhven's Spatial Brand Showcase.
 */
export const SplineSceneView: React.FC<SplineSceneViewProps> = ({
  sceneUrl,
  onSwitchToSculpture,
}) => {
  const trimmed = sceneUrl.trim();

  if (!trimmed) {
    return (
      <div className="flex h-[320px] sm:h-[380px] lg:h-[420px] w-full flex-col items-center justify-center rounded-lg border border-[#EAE0F5] bg-[#F8F4FF] p-6 text-center">
        <div className="flex h-11 w-11 items-center justify-center rounded-md bg-[#7F00FF]/10 text-[#7F00FF]">
          <Box className="h-5 w-5" />
        </div>
        <h3 className="mt-4 text-base font-bold text-[#251538]">Spline 3D Scene Ready</h3>
        <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-[#6E607D]">
          Connect via <code className="font-mono text-[#7F00FF]">spline-mcp</code> or paste any
          exported <code className="font-mono text-[#251538]">.splinecode</code> URL above to render
          an interactive Spline scene inside the Yazhven portfolio.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={onSwitchToSculpture}
            className="rounded-md bg-[#7F00FF] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#3C2469]"
          >
            View Yazhven 3D Sculpture
          </button>
          <a
            href="https://spline.design"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#EAE0F5] bg-white px-3.5 py-2 text-xs font-semibold text-[#251538] transition hover:border-[#7F00FF]"
          >
            <span>Open Spline</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#7F00FF]" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <SplineErrorBoundary onReset={onSwitchToSculpture}>
      <Suspense
        fallback={
          <div className="flex h-[320px] sm:h-[380px] lg:h-[420px] w-full items-center justify-center rounded-lg border border-[#EAE0F5] bg-[#F8F4FF] text-xs font-medium text-[#6E607D]">
            Loading Spline 3D Scene...
          </div>
        }
      >
        <div className="h-[320px] sm:h-[380px] lg:h-[420px] w-full overflow-hidden rounded-lg border border-[#EAE0F5] bg-[#160B24]">
          <LazySpline scene={trimmed} />
        </div>
      </Suspense>
    </SplineErrorBoundary>
  );
};

