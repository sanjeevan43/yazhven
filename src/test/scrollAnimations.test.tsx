import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import {
  CountUp,
  EyebrowDraw,
  Parallax,
  Reveal,
  ScrollProgressBar,
  SplitText,
  StaggerCards,
  formatCountUpValue,
  parseCountUpValue,
} from '../components/animation';
import { BackgroundVideo } from '../components/video/BackgroundVideo';
import { Hero } from '../components/sections/Hero';
import { Footer } from '../components/layout/Footer';
import { HomePage } from '../pages/HomePage';
import { AIEngineProvider } from '../features/ai';
import { scrollToTarget } from '../lib/scroll';

function mockMatchMedia(matchesReduced: boolean) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: query.includes('prefers-reduced-motion') ? matchesReduced : false,
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

describe('Scroll Animation System', () => {
  beforeEach(() => {
    mockMatchMedia(false);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('parses and formats numeric CountUp metrics cleanly while skipping non-numeric labels', () => {
    const percent = parseCountUpValue('99.9%');
    expect(percent).toEqual({
      prefix: '',
      value: 99.9,
      decimals: 1,
      suffix: '%',
      useGrouping: false,
    });
    expect(formatCountUpValue(50, percent!)).toBe('50.0%');

    const lt = parseCountUpValue('< 1.2s');
    expect(lt).toEqual({
      prefix: '< ',
      value: 1.2,
      decimals: 1,
      suffix: 's',
      useGrouping: false,
    });
    expect(formatCountUpValue(1.2, lt!)).toBe('< 1.2s');

    const inr = parseCountUpValue('₹6,000');
    expect(inr).toEqual({
      prefix: '₹',
      value: 6000,
      decimals: 0,
      suffix: '',
      useGrouping: true,
    });
    expect(formatCountUpValue(6000, inr!)).toBe('₹6,000');

    expect(parseCountUpValue('Zero Lock-in')).toBeNull();
  });

  it('splits heading words in SplitText and preserves gradient clip classes inside nested spans', () => {
    const { container } = render(
      <SplitText as="h2">
        Simple pricing for{' '}
        <span className="bg-gradient-to-r from-[#0EA5E9] to-[#7C3AED] bg-clip-text text-transparent">
          growing businesses.
        </span>
      </SplitText>,
    );

    const words = container.querySelectorAll('[data-split-word]');
    expect(words.length).toBe(5);
    expect(words[3].className).toContain('bg-clip-text');
    expect(container.textContent).toContain('Simple pricing for growing businesses.');
  });

  it('renders Reveal, Parallax, CountUp, EyebrowDraw, and StaggerCards cleanly', () => {
    render(
      <div>
        <EyebrowDraw>01 / TEST EYEBROW</EyebrowDraw>
        <Reveal>
          <p>Subtext copy</p>
        </Reveal>
        <Parallax speed={0.2}>
          <div>Glow Layer</div>
        </Parallax>
        <CountUp value="99.9%" />
        <StaggerCards>
          <div data-stagger-card="">Card One</div>
        </StaggerCards>
      </div>,
    );

    expect(screen.getByText('01 / TEST EYEBROW')).toBeInTheDocument();
    expect(screen.getByText('Subtext copy')).toBeInTheDocument();
    expect(screen.getByText('99.9%')).toBeInTheDocument();
    expect(screen.getByText('Card One')).toBeInTheDocument();
  });

  it('disables ScrollProgressBar and uses non-smooth window.scrollTo when prefers-reduced-motion is active', () => {
    mockMatchMedia(true);
    const scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

    const { container } = render(<ScrollProgressBar />);
    expect(container.firstChild).toBeNull();

    scrollToTarget(500, { offset: -80 });
    expect(scrollToSpy).toHaveBeenCalledWith(0, 420);
  });

  it('renders ScrollProgressBar 2px gradient bar when motion is allowed', () => {
    mockMatchMedia(false);
    const { container } = render(<ScrollProgressBar />);
    const bar = container.firstElementChild;
    expect(bar).not.toBeNull();
    expect(bar?.className).toContain('h-[2px]');
  });

  it('keeps BackgroundVideo <video> props untouched and Hero copy preserved', () => {
    const { container } = render(
      <MemoryRouter>
        <BackgroundVideo />
        <Hero
          primaryCtaLabel="Talk to Us, It's Free"
          primaryCtaVariant="A"
          subheadlineText="From your first idea to launch day, we work beside you, with honest pricing from ₹6,000 and complete ownership of everything we build."
        />
      </MemoryRouter>,
    );

    const video = container.querySelector('video');
    expect(video).not.toBeNull();
    expect(video?.hasAttribute('autoplay')).toBe(true);
    expect(video?.hasAttribute('loop')).toBe(true);
    expect(video?.hasAttribute('playsinline')).toBe(true);
    expect(video?.className).toContain('object-cover');

    expect(screen.getByText(/BUILT WITH HONESTY/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Scroll to next section/i })).toBeInTheDocument();
  });

  it('renders HomePage section anchors without copy or structural regressions', () => {
    const { container } = render(
      <MemoryRouter>
        <AIEngineProvider>
          <HomePage />
        </AIEngineProvider>
      </MemoryRouter>,
    );

    expect(container.querySelector('#hero')).not.toBeNull();
    expect(container.querySelector('#expertise')).not.toBeNull();
    expect(container.querySelector('#pricing')).not.toBeNull();
    expect(container.querySelector('#services')).not.toBeNull();
    expect(container.querySelector('#work')).not.toBeNull();
    expect(container.querySelector('#process')).not.toBeNull();
    expect(container.querySelector('#contact')).not.toBeNull();
  });

  it('renders dark opaque Footer above background video without slate/violet text leaks', () => {
    const { container } = render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>,
    );

    const footer = container.querySelector('footer');
    expect(footer).not.toBeNull();
    expect(footer?.className).toContain('z-20');
    expect(footer?.style.backgroundColor).toBe('rgb(7, 8, 13)');
    expect(footer?.className).not.toContain('bg-[#F8FAFF]');
    expect(footer?.innerHTML).not.toMatch(/text-slate-|text-violet-|#7C3AED/);
    expect(screen.getByText(/Zero Cloud Leakage/i)).toBeInTheDocument();
    expect(screen.getByText(/Launch Assistant/i)).toBeInTheDocument();
  });
});
