import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { SplineSceneView } from '../components/three/SplineSceneView';
import { SpatialBrandShowcase } from '../components/three/SpatialBrandShowcase';

describe('3D Spatial Brand Showcase & Spline View', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ ok: true }),
      }),
    );
  });

  it('renders Spline setup state when sceneUrl is empty and switches back to sculpture', () => {
    const onSwitch = vi.fn();
    render(<SplineSceneView sceneUrl="" onSwitchToSculpture={onSwitch} />);

    expect(screen.getByText('Spline 3D Scene Ready')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /view yazhven 3d sculpture/i }));
    expect(onSwitch).toHaveBeenCalledTimes(1);
  });

  it('renders the 3D Website Studio pipeline and toggles between R3F and Spline', async () => {
    render(
      <BrowserRouter>
        <SpatialBrandShowcase scrollProgress={0.42} />
      </BrowserRouter>,
    );

    expect(screen.getByText(/01 · Product Assets/i)).toBeInTheDocument();
    expect(screen.getByText(/02 · Design Reference/i)).toBeInTheDocument();
    expect(screen.getByText(/03 · Build/i)).toBeInTheDocument();
    expect(screen.getByText(/Scroll: 42%/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /spline scene/i }));
    expect(screen.getByText('Spline 3D Scene Ready')).toBeInTheDocument();
  });
});

