import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { HeroLogoReveal } from '../components/animation/HeroLogoReveal';

describe('Full-Hero 3D HeroLogoReveal', () => {
  it('renders full-bleed hero 3D logo reveal container with device tier attribute', () => {
    render(<HeroLogoReveal scrollProgress={0} revealKey={0} />);

    const stage = screen.getByLabelText(/Full Hero 3D Logo Reveal/i);
    expect(stage).toBeInTheDocument();
    expect(stage.className).toContain('absolute inset-0');
    expect(stage).toHaveAttribute('data-device-tier');
  });

  it('supports switching to interactive 3D mode and re-triggering reveal', () => {
    const { rerender } = render(
      <HeroLogoReveal scrollProgress={0.1} revealKey={1} interactive3D={false} />,
    );
    expect(screen.getByLabelText(/Full Hero 3D Logo Reveal/i)).toBeInTheDocument();

    rerender(<HeroLogoReveal scrollProgress={0.2} revealKey={2} interactive3D={true} />);
    expect(screen.getByLabelText(/Full Hero 3D Logo Reveal/i)).toBeInTheDocument();
  });
});
