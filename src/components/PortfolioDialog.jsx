import { useId, useRef } from 'react';
import { X } from 'lucide-react';

export default function PortfolioDialog({ dialogRef, title, iconClose = false, children }) {
  const titleId = useId();
  const backdropDown = useRef(false);

  return (
    <dialog
      ref={dialogRef}
      className={`portfolio-dialog${iconClose ? ' portfolio-dialog-compact' : ''}`}
      aria-label={iconClose ? title : undefined}
      aria-labelledby={iconClose ? undefined : titleId}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          event.currentTarget.close();
        }
      }}
      onPointerDown={(event) => {
        backdropDown.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (backdropDown.current && event.target === event.currentTarget) {
          event.currentTarget.close();
        }
      }}
    >
      <div className="portfolio-dialog-body">
        <div className="portfolio-dialog-header">
          {!iconClose && <h2 id={titleId}>{title}</h2>}
          <form method="dialog">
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
