// Calibration (2.2.1, should be flagged): the notice closes itself after five seconds, no pause.
import { useEffect } from 'react';

export function AutoNotice({ text, onClose }: { text: string; onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(() => onClose(), 5000);
    return () => clearTimeout(timer);
  }, [onClose]);
  return <div role="status">{text}</div>;
}
