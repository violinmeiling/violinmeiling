import { useId, useRef } from 'react';
import { X } from 'lucide-react';

function dismiss(dialog) {
  if (dialog.classList.contains('portfolio-dialog-closing')) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    dialog.close();
  } else {
    dialog.classList.add('portfolio-dialog-closing');
  }
}

export default function PortfolioDialog({ dialogRef, title, iconClose = false, stickyClose = false, children }) {
  const titleId = useId();
  const backdropDown = useRef(false);

  return (
    <dialog
      ref={dialogRef}
      className={`portfolio-dialog${iconClose ? ' portfolio-dialog-compact' : ''}${stickyClose ? ' portfolio-dialog-sticky-close' : ''}`}
      aria-label={iconClose ? title : undefined}
      aria-labelledby={iconClose ? undefined : titleId}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          dismiss(event.currentTarget);
        }
      }}
      onCancel={(event) => {
        event.preventDefault();
        dismiss(event.currentTarget);
      }}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget && !event.nativeEvent.pseudoElement
          && event.animationName === 'portfolio-dialog-fade-out') {
          event.currentTarget.classList.remove('portfolio-dialog-closing');
          event.currentTarget.close();
        }
      }}
      onClose={(event) => event.currentTarget.classList.remove('portfolio-dialog-closing')}
      onPointerDown={(event) => {
        backdropDown.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (backdropDown.current && event.target === event.currentTarget) {
          dismiss(event.currentTarget);
        }
      }}
    >
      <div className="portfolio-dialog-body">
        <div className="portfolio-dialog-header">
          {!iconClose && <h2 id={titleId}>{title}</h2>}
          <form method="dialog" onSubmit={(event) => {
            event.preventDefault();
            dismiss(dialogRef.current);
          }}>
            <button
              type="submit"
              className={iconClose ? 'portfolio-dialog-close' : 'portfolio-button'}
              aria-label={iconClose ? 'Close' : undefined}
              autoFocus
            >
              {iconClose ? <X size={16} aria-hidden="true" /> : 'Close'}
            </button>
          </form>
        </div>
        {children}
      </div>
    </dialog>
  );
}
