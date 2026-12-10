// Calibration (2.1.4, should be flagged): a document-level listener opens search on the bare "s" key.
import { useEffect, useState } from 'react';

export function QuickFind() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 's') setVisible(true);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);
  return visible ? <div role="search">Find</div> : null;
}
