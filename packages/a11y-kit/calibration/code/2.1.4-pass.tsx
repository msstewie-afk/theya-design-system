// Calibration (2.1.4, should pass): the same shortcut needs Ctrl or Cmd.
import { useEffect, useState } from 'react';

export function QuickFind() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key === 's') setVisible(true);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);
  return visible ? <div role="search">Find</div> : null;
}
