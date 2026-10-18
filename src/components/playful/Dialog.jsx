import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export default function Dialog({ title, children, onClose, wide = false }) {
  const dialogRef = useRef(null);
  useEffect(() => {
    const previous = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const root = document.getElementById('bs-page');
    if (root) root.inert = true;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.querySelector('button, [href], input, select, textarea')?.focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab') return;
      const elements = [...dialogRef.current.querySelectorAll('button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex="0"]')].filter(el => el.getClientRects().length);
      if (!elements.length) return;
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && (document.activeElement === first || !dialogRef.current.contains(document.activeElement))) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && (document.activeElement === last || !dialogRef.current.contains(document.activeElement))) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (root) root.inert = false;
      if (previous?.isConnected) previous.focus();
      else root?.querySelector('.bs-brand')?.focus();
    };
  }, [onClose]);

  return <div className="bs-dialog-backdrop" onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
    <section className={`bs-dialog ${wide ? 'bs-dialog-wide' : ''}`} role="dialog" aria-modal="true" aria-labelledby="bs-dialog-title" ref={dialogRef}>
      <header className="bs-dialog-header"><h2 id="bs-dialog-title">{title}</h2><button className="bs-icon-button" onClick={onClose} aria-label="Close dialog"><X size={23}/></button></header>
      {children}
    </section>
  </div>;
}
