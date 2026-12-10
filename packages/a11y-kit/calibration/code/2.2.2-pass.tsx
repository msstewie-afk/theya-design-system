// Calibration (2.2.2, should pass): the same rotation with a pause button.
import { useEffect, useState } from 'react';

export function Slides({ items }: { items: string[] }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setCurrent((i) => (i + 1) % items.length), 4000);
    return () => clearInterval(id);
  }, [items.length, paused]);
  return (
    <div>
      <div aria-live="off">{items[current]}</div>
      <button type="button" onClick={() => setPaused((p) => !p)}>{paused ? 'Play' : 'Pause'}</button>
    </div>
  );
}
