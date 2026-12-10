// Calibration (2.5.1, should pass): the pinch stays, plus buttons that zoom the same way.
import { useState } from 'react';

export function PhotoZoom({ src }: { src: string }) {
  const [scale, setScale] = useState(1);
  const handleTouch = (e: React.TouchEvent) => {
    if (e.touches.length === 2) setScale((s) => Math.min(s + 0.1, 3));
  };
  return (
    <div>
      <img src={src} alt="" style={{ transform: `scale(${scale})` }} onTouchStart={handleTouch} />
      <button type="button" onClick={() => setScale((s) => Math.min(s + 0.1, 3))}>Zoom in</button>
      <button type="button" onClick={() => setScale((s) => Math.max(s - 0.1, 1))}>Zoom out</button>
    </div>
  );
}
