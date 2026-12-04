import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { SectionHeading } from '../components/ui/SectionHeading';
import { FadeUp } from '../components/animation/FadeUp';
import { BackgroundVideo } from '../components/video/BackgroundVideo';
import { productsData } from '../data/products';
import { projectsData } from '../data/projects';

describe('Shared UI Components', () => {
  it('renders Button with text and clickability', () => {
    render(<Button>Get Started</Button>);
    const button = screen.getByRole('button', { name: /get started/i });
    expect(button).toBeInTheDocument();
    expect(button).not.toBeDisabled();
  });

  it('renders Button with loading state disabled', () => {
    render(<Button isLoading>Submitting</Button>);
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });

  it('renders Button as link when "to" is provided', () => {
    render(
      <BrowserRouter>
        <Button to="/contact">Contact Us</Button>
      </BrowserRouter>
    );
    const link = screen.getByRole('link', { name: /contact us/i });
    expect(link).toHaveAttribute('href', '/contact');
  });

  it('renders Badge with dot indicator and label', () => {
    render(<Badge variant="purple" dot>Available</Badge>);
    expect(screen.getByText('Available')).toBeInTheDocument();
  });

  it('renders SectionHeading with title and description', () => {
    render(
      <SectionHeading
        badge="Enterprise"
        title="Engineering"
        gradientWord="Precision"
        description="High-velocity software engineering."
      />
    );
    expect(screen.getByText('Enterprise')).toBeInTheDocument();
    expect(screen.getByText('Precision')).toBeInTheDocument();
    expect(screen.getByText(/high-velocity software engineering/i)).toBeInTheDocument();
  });

  it('renders FadeUp with children and custom element tag', () => {
    render(
      <FadeUp as="span" delay={0.15}>
        AUTOMATION
      </FadeUp>
    );
    expect(screen.getByText('AUTOMATION')).toBeInTheDocument();
  });

  it('renders BackgroundVideo with local 3D reveal MP4, muted, loop, playsInline, and visible opacity', () => {
    render(<BackgroundVideo />);
    const video = document.querySelector('video') as HTMLVideoElement;
    expect(video).toBeInTheDocument();
    expect(video).toHaveAttribute('src', '/video/yazhven-logo-reveal.mp4');
    expect(video).toHaveAttribute('loop');
    expect(video).toHaveAttribute('playsinline');
    expect(video.muted).toBe(true);
    expect(video.className).toContain('opacity-100');
    expect(document.querySelector('[data-device-tier]')).toBeInTheDocument();
  });
});

describe('Product and Project Filtering Logic', () => {
  it('contains expected categories in products catalog', () => {
    const categories = new Set(productsData.map((p) => p.category));
    expect(categories.has('AI & Machine Learning')).toBe(true);
    expect(categories.has('Developer Tools')).toBe(true);
  });

  it('filters projects by category correctly', () => {
    const webProjects = projectsData.filter((p) => p.category === 'Web Applications');
    expect(webProjects.length).toBeGreaterThan(0);
    webProjects.forEach((p) => {
      expect(p.category).toBe('Web Applications');
    });
  });

  it('has valid slugs for all products and projects without spaces or uppercase', () => {
    productsData.forEach((p) => {
      expect(p.slug).toMatch(/^[a-z0-9-]+$/);
    });
    projectsData.forEach((p) => {
      expect(p.slug).toMatch(/^[a-z0-9-]+$/);
    });
  });
});
