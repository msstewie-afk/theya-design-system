// Calibration (2.2.1, should pass): hovering or focusing the notice holds the timer.
import { useEffect, useRef } from 'react';

export function AutoNotice({ text, onClose }: { text: string; onClose: () => void }) {
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const start = () => { timer.current = setTimeout(() => onClose(), 5000); };
  const hold = () => clearTimeout(timer.current);
  useEffect(() => { start(); return hold; }, []);
  return (
    <div role="status" tabIndex={0} onMouseEnter={hold} onMouseLeave={start} onFocus={hold} onBlur={start}>
      {text}
    </div>
  );
}
