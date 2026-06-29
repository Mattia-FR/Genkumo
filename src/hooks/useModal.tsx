import { type ReactNode, useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import "./useModal.css";

export function useModal() {
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, close]);

  const portal = useCallback(
    (content: ReactNode, labelId?: string) => {
      if (!isOpen) return null;

      return createPortal(
        <div className="modal">
          <button
            type="button"
            className="modal__backdrop"
            aria-label="Fermer"
            onClick={close}
          />
          <div
            className="modal__dialog"
            role="dialog"
            aria-modal="true"
            {...(labelId ? { "aria-labelledby": labelId } : {})}
          >
            <button
              type="button"
              className="modal__close"
              onClick={close}
              aria-label="Fermer"
            >
              ×
            </button>
            {content}
          </div>
        </div>,
        document.body,
      );
    },
    [isOpen, close],
  );

  return { isOpen, open, close, portal };
}
