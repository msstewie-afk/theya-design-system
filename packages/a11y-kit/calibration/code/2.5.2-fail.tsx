// Calibration (2.5.2, should be flagged): the row is deleted the moment the pointer goes down.
export function RemovableRow({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <div>
      {label}
      <span role="button" tabIndex={0} onPointerDown={() => onRemove()}>Remove</span>
    </div>
  );
}
