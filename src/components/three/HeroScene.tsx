import React, { Suspense, Component, ErrorInfo, ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sparkles } from '@react-three/drei';
import { LogoSculpture } from './LogoSculpture';
import { SceneFallback } from './SceneFallback';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ThreeErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.warn('Three.js hero rendering issue handled gracefully:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface HeroSceneProps {
  scrollProgress?: number;
  className?: string;
  hideBadge?: boolean;
  interactiveControls?: boolean;
  sculptureOffsetX?: number;
  sculptureScale?: number;
  revealKey?: number;
  fallback?: ReactNode;
}

export const HeroScene: React.FC<HeroSceneProps> = ({
  scrollProgress = 0,
  className = 'relative w-full max-w-[540px] h-[320px] sm:h-[380px] lg:h-[420px] mx-auto select-none overflow-hidden',
  hideBadge = false,
  interactiveControls = true,
  sculptureOffsetX = 0,
  sculptureScale = 1.05,
  revealKey = 0,
  fallback,
}) => {
  const isWebGLAvailable = useWebGLSupport();
  const prefersReducedMotion = useReducedMotion();

  if (!isWebGLAvailable) {
    return <>{fallback ?? <SceneFallback label="WebGL Hardware Accelerated Fallback" />}</>;
  }

  return (
    <div className={className}>
      <ThreeErrorBoundary
        fallback={fallback ?? <SceneFallback label="Interactive Display Fallback" />}
      >
        <Suspense fallback={fallback ?? <SceneFallback label="Loading 3D Sculpture..." />}>
          <Canvas
            camera={{ position: [0, 0, 4.9], fov: 42 }}
            dpr={[1, 1.8]}
            gl={{
              antialias: true,
              powerPreference: 'high-performance',
              alpha: true,
            }}
            className="w-full h-full cursor-grab active:cursor-grabbing"
          >
            {/* Chrome Studio Ambient Environment */}
            <ambientLight intensity={1.15} color="#E2E8F0" />

            {/* Key Studio Light (Chrome White) */}
            <directionalLight position={[3, 4, 4]} intensity={2.1} color="#F8FAFC" />

            {/* Dominant Video Fill Light: Electric Cyan (#38BDF8) */}
            <directionalLight
              position={[-4, -1, 3]}
              intensity={1.55 + scrollProgress * 0.45}
              color="#38BDF8"
            />

            {/* Rim Highlight 1: Warm Ember Spark (#F59E0B) */}
            <directionalLight position={[4, 4, -2]} intensity={0.65} color="#F59E0B" />

            {/* Rim Highlight 2: Ice Blue (#38BDF8) */}
            <directionalLight position={[-4, -3, -2]} intensity={0.65} color="#38BDF8" />

            {/* Ambient 3D Depth Particles */}
            {!prefersReducedMotion && (
              <Sparkles
                count={48}
                scale={[7.5, 4.2, 4]}
                size={2.2}
                speed={0.35}
                opacity={0.55}
                color="#38BDF8"
              />
            )}

            {/* Authentic Yazhven 3D Logo Sculpture with Z-Depth Reveal */}
            <LogoSculpture
              reducedMotion={prefersReducedMotion}
              scrollProgress={scrollProgress}
              offsetX={sculptureOffsetX}
              scale={sculptureScale}
              revealKey={revealKey}
            />

            {interactiveControls && (
              <OrbitControls
                enableZoom={false}
                enablePan={false}
                autoRotate={false}
                maxPolarAngle={Math.PI / 1.7}
                minPolarAngle={Math.PI / 2.3}
                maxAzimuthAngle={Math.PI / 3.2}
                minAzimuthAngle={-Math.PI / 3.2}
                dampingFactor={0.06}
              />
            )}
          </Canvas>
        </Suspense>
      </ThreeErrorBoundary>

      {!hideBadge && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 pointer-events-none">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-white/95 border border-[#EAE0F5] text-[10px] text-[#6E607D] shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00F5D4]" />
            <span>Yazhven 3D Sculpture • Drag to inspect</span>
          </div>
        </div>
      )}
    </div>
  );
};
