import React, { useEffect } from 'react';
import { FaXmark } from 'react-icons/fa6';
import type { DialogProps, DialogSize } from '../../types/dialog.types';

const SIZE_CLASSES: Record<DialogSize, string> = {
  md: 'max-w-lg',
  lg: 'max-w-3xl',
  xl: 'max-w-5xl',
  full: 'max-w-7xl w-[95vw]',
};

const Dialog = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'xl',
}: DialogProps) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <dialog
      className="modal modal-open"
      open
      aria-modal="true"
      aria-labelledby={title ? 'dialog-title' : undefined}
    >
      <div className={`modal-box ${SIZE_CLASSES[size]} max-h-[90vh] flex flex-col gap-4`}>
        <div className="flex items-center justify-between gap-3 border-b border-base-200 pb-3">
          {title ? (
            <h3 id="dialog-title" className="text-lg font-bold">
              {title}
            </h3>
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={onClose}
            className="btn btn-sm btn-circle btn-ghost"
            aria-label="Close dialog"
          >
            <FaXmark className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-auto flex-1">{children}</div>
      </div>

      <form method="dialog" className="modal-backdrop">
        <button type="button" onClick={onClose} aria-label="Close backdrop">
          close
        </button>
      </form>
    </dialog>
  );
};

export default React.memo(Dialog);
