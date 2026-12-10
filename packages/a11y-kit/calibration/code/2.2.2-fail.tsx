// Calibration (2.2.2, should be flagged): slides advance on their own, no way to halt them.
import { useEffect, useState } from 'react';

export function Slides({ items }: { items: string[] }) {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setCurrent((i) => (i + 1) % items.length), 4000);
    return () => clearInterval(id);
  }, [items.length]);
  return <div aria-live="off">{items[current]}</div>;
}
