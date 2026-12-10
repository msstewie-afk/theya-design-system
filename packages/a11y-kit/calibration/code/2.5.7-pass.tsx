// Calibration (2.5.7, should PASS): the same drag-to-reorder playlist, plus a
// single-pointer-free path: focus a track and move it with the arrow keys.
import { useState } from 'react';
import type { KeyboardEvent } from 'react';

export function ReorderablePlaylist({ tracks }: { tracks: string[] }) {
  const [order, setOrder] = useState(tracks);
  const [dragged, setDragged] = useState<number | null>(null);

  const move = (from: number, to: number) => {
    if (from === to || to < 0 || to >= order.length) return;
    const next = [...order];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    setOrder(next);
  };

  const onKeyDown = (index: number) => (event: KeyboardEvent<HTMLLIElement>) => {
    if (event.key === 'ArrowUp') move(index, index - 1);
    if (event.key === 'ArrowDown') move(index, index + 1);
  };

  return (
    <ol aria-label="Playlist">
      {order.map((track, index) => (
        <li
          key={track}
          tabIndex={0}
          draggable="true"
          onDragStart={() => setDragged(index)}
          onDragOver={(event) => event.preventDefault()}
          onDrop={() => {
            if (dragged !== null) move(dragged, index);
            setDragged(null);
          }}
          onKeyDown={onKeyDown(index)}
          aria-roledescription="sortable item"
        >
          {track}
        </li>
      ))}
    </ol>
  );
}
