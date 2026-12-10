// Calibration (2.5.7, should FAIL): the playlist can only be reordered by dragging.
// There is no keyboard path and no position field, so someone who cannot drag
// has no way to change the order.
import { useState } from 'react';

export function DragOnlyPlaylist({ tracks }: { tracks: string[] }) {
  const [order, setOrder] = useState(tracks);
  const [dragged, setDragged] = useState<number | null>(null);

  const dropOn = (target: number) => {
    if (dragged === null || dragged === target) return;
    const next = [...order];
    const [moved] = next.splice(dragged, 1);
    next.splice(target, 0, moved);
    setOrder(next);
    setDragged(null);
  };

  return (
    <ol aria-label="Playlist">
      {order.map((track, index) => (
        <li
          key={track}
          draggable="true"
          onDragStart={() => setDragged(index)}
          onDragOver={(event) => event.preventDefault()}
          onDrop={() => dropOn(index)}
        >
          {track}
        </li>
      ))}
    </ol>
  );
}
