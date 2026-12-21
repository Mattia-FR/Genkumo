import { type ReactNode, useCallback, useEffect, useRef } from "react";
import "./useModal.css";

const supportsClosedBy =
  typeof HTMLDialogElement !== "undefined" &&
  "closedBy" in HTMLDialogElement.prototype;

type ClosedBy = "any" | "closerequest";

type UseModalOptions = {
  className?: string;
  closedBy?: ClosedBy;
};

function isOutsideDialog(
  event: Pick<PointerEvent, "clientX" | "clientY">,
  dialog: HTMLDialogElement,
) {
  const rect = dialog.getBoundingClientRect();
  return (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  );
}

export function useModal({
  className,
  closedBy = "any",
}: UseModalOptions = {}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = useCallback(() => {
    dialogRef.current?.showModal();
  }, []);

  const close = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || supportsClosedBy || closedBy !== "any") return;

    let pressedOutside = false;

    const onPointerDown = (event: PointerEvent) => {
      pressedOutside = isOutsideDialog(event, dialog);
    };

    const onPointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutsideDialog(event, dialog)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [closedBy]);

  const modal = useCallback(
    (content: ReactNode, labelId?: string) => {
      return (
        <dialog
          ref={dialogRef}
          className={className ? `modal ${className}` : "modal"}
          {...(labelId ? { "aria-labelledby": labelId } : {})}
          {...({ closedby: closedBy } as Record<string, string>)}
        >
          <div className="modal__toolbar">
            <button
              type="button"
              className="modal__close"
              aria-label="Fermer"
              onClick={close}
            >
              ×
            </button>
          </div>
          {content}
        </dialog>
      );
    },
    [className, close, closedBy],
  );

  return { open, close, modal };
}
