/* eslint-disable no-underscore-dangle */
import { useEffect, useRef } from 'react';

const useTimeout = () => {
  const [_setTimeout] = useTimeoutWithClear();

  return _setTimeout;
};

export const useTimeoutWithClear = (): [
  (callback: () => void, duration?: number) => void,
  () => void,
] => {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const _setTimeout = (callback: () => void, duration?: number) => {
    timeoutRef.current = setTimeout(callback, duration);
  };

  const _clearTimeout = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  useEffect(() => {
    return () => {
      _clearTimeout();
    };
  }, []);

  return [_setTimeout, _clearTimeout];
};

export default useTimeout;
