// Calibration (2.5.2, should pass): press only moves focus; the action runs on click.
export function RemovableRow({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <div>
      {label}
      <button type="button" onPointerDown={(e) => e.currentTarget.focus()} onClick={() => onRemove()}>
        Remove
      </button>
    </div>
  );
}
