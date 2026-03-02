import { useState, useEffect, useRef, useCallback } from 'react';

export const useAI = () => {
  const [isReady, setIsReady] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const workerRef = useRef(null);

  useEffect(() => {
    // Initialize the worker
    workerRef.current = new Worker(new URL('../workers/ai.worker.js', import.meta.url), {
      type: 'module'
    });

    workerRef.current.onmessage = (event) => {
      const { type, data } = event.data;

      switch (type) {
        case 'PROGRESS':
          if (data.status === 'progress') {
            setProgress(data.progress);
          }
          break;
        case 'READY':
          setIsReady(true);
          setProgress(100);
          break;
        case 'RESULT':
          setResult(data);
          setIsGenerating(false);
          break;
        case 'ERROR':
          setError(data);
          setIsGenerating(false);
          break;
        default:
          break;
      }
    };

    workerRef.current.postMessage({ type: 'INITIALIZE' });

    return () => {
      if (workerRef.current) {
        workerRef.current.terminate();
      }
    };
  }, []);

  const generateHoroscope = useCallback((userData) => {
    if (!isReady || isGenerating) return;

    setIsGenerating(true);
    setResult(null);
    setError(null);

    workerRef.current.postMessage({
      type: 'GENERATE',
      data: userData
    });
  }, [isReady, isGenerating]);

  return {
    isReady,
    isGenerating,
    progress,
    result,
    error,
    generateHoroscope
  };
};
