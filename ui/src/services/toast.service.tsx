import { useCallback, useEffect, useRef, useState } from 'react';

type ToastServiceOptions = {
  durationMs?: number;
  className?: string;
};

type ToastServiceResult = {
  showErrorToast: (message: string) => void;
  showInfoToast: (message: string) => void;
  hideToast: () => void;
  Toast: JSX.Element | null;
};

type ToastVariant = 'error' | 'info';

export function useToastService(options?: ToastServiceOptions): ToastServiceResult {
  const durationMs = options?.durationMs ?? 5000;
  const className = options?.className ?? 'security-toast';

  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [toastVariant, setToastVariant] = useState<ToastVariant>('error');
  const toastTimeoutRef = useRef<number | null>(null);

  const clearToastTimer = useCallback((): void => {
    if (toastTimeoutRef.current !== null) {
      window.clearTimeout(toastTimeoutRef.current);
      toastTimeoutRef.current = null;
    }
  }, []);

  const hideToast = useCallback((): void => {
    clearToastTimer();
    setToastVisible(false);
  }, [clearToastTimer]);

  const showErrorToast = useCallback(
    (message: string): void => {
      clearToastTimer();
      setToastVariant('error');
      setToastMessage(message);
      setToastVisible(true);

      toastTimeoutRef.current = window.setTimeout(() => {
        setToastVisible(false);
      }, durationMs);
    },
    [clearToastTimer, durationMs]
  );

  const showInfoToast = useCallback(
    (message: string): void => {
      clearToastTimer();
      setToastVariant('info');
      setToastMessage(message);
      setToastVisible(true);

      toastTimeoutRef.current = window.setTimeout(() => {
        setToastVisible(false);
      }, durationMs);
    },
    [clearToastTimer, durationMs]
  );

  useEffect(() => {
    return () => {
      clearToastTimer();
    };
  }, [clearToastTimer]);

  return {
    showErrorToast,
    showInfoToast,
    hideToast,
    Toast: toastVisible ? (
      <div
        className={`${className}${toastVariant === 'info' ? ` ${className}-info` : ''}`}
        role={toastVariant === 'info' ? 'status' : 'alert'}
        aria-live={toastVariant === 'info' ? 'polite' : 'assertive'}
      >
        {toastMessage}
      </div>
    ) : null
  };
}
