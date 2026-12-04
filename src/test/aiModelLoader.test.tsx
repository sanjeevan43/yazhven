import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AIModelLoader } from '../features/ai/components/AIModelLoader';

describe('AIModelLoader UI States', () => {
  it('shows cache-loading copy instead of downloading copy when loading from cache', () => {
    render(
      <AIModelLoader
        state="loading"
        progress={{ progress: 0.24, text: 'Loading model from cache[1/8]: 65MB loaded' }}
      />,
    );
    expect(screen.getByText(/Loading Local AI into WebGPU \(24%\)/i)).toBeInTheDocument();
  });

  it('shows caching copy when fetching initial weights', () => {
    render(
      <AIModelLoader
        state="downloading"
        progress={{ progress: 0.5, text: 'Fetching param shard 4/8' }}
      />,
    );
    expect(screen.getByText(/Caching Local AI Model \(50%\)/i)).toBeInTheDocument();
  });
});

