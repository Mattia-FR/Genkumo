import { type ReactNode, useCallback, useEffect, useRef } from "react";
import "./useModal.css";

const supportsClosedBy =
  typeof HTMLDialogElement !== "undefined" &&
  "closedBy" in HTMLDialogElement.prototype;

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

export function useModal() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = useCallback(() => {
    dialogRef.current?.showModal();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || supportsClosedBy) return;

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
  }, []);

  const modal = useCallback((content: ReactNode, labelId?: string) => {
    return (
      <dialog
        ref={dialogRef}
        className="modal"
        {...(labelId ? { "aria-labelledby": labelId } : {})}
        {...({ closedby: "any" } as Record<string, string>)}
      >
        <form method="dialog">
          <button type="submit" className="modal__close" aria-label="Fermer">
            ×
          </button>
        </form>
        {content}
      </dialog>
    );
  }, []);

  return { open, modal };
}
