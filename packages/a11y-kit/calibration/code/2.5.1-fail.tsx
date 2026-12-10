// Calibration (2.5.1, should be flagged): zoom works only with a two-finger pinch.
import { useState } from 'react';

export function PhotoZoom({ src }: { src: string }) {
  const [scale, setScale] = useState(1);
  const handleTouch = (e: React.TouchEvent) => {
    if (e.touches.length === 2) setScale((s) => Math.min(s + 0.1, 3));
  };
  return <img src={src} alt="" style={{ transform: `scale(${scale})` }} onTouchStart={handleTouch} />;
}
