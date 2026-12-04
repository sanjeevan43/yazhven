import { useContext } from 'react';
import { AIEngineContext, AIEngineContextValue } from '../engine/AIEngineProvider';

export function useAIEngine(): AIEngineContextValue {
  const context = useContext(AIEngineContext);
  if (!context) {
    throw new Error('useAIEngine must be used within an AIEngineProvider');
  }
  return context;
}
