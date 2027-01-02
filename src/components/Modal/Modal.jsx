import { useEffect, useId, useRef } from "react";

import { CloseIcon } from "../Icons/Icons.jsx";
import "./Modal.css";

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type='hidden'])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

// فقط عناصری که در حال حاضر قابل مشاهده هستند
function getFocusableElements(container) {
  return [...container.querySelectorAll(FOCUSABLE_SELECTOR)].filter(
    (element) => element.getClientRects().length > 0,
  );
}

function Modal({ title, onClose, children }) {
  const titleId = useId();
  const dialogRef = useRef(null);
  const previouslyFocusedRef = useRef(null);

  // بستن با Escape و نگه داشتن فوکوس داخل مودال با Tab
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const container = dialogRef.current;

      if (!container) {
        return;
      }

      const focusable = getFocusableElements(container);

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || active === container)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  // انتقال فوکوس به مودال هنگام باز شدن و برگرداندن آن به دکمهٔ قبلی هنگام بستن
  useEffect(() => {
    previouslyFocusedRef.current = document.activeElement;
    dialogRef.current?.focus();

    return () => {
      if (previouslyFocusedRef.current instanceof HTMLElement) {
        previouslyFocusedRef.current.focus();
      }
    };
  }, []);

  // کلیک روی پس‌زمینه (بیرون از جعبهٔ مودال) مودال را می‌بندد
  function handleOverlayMouseDown(event) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  return (
    <div className="modal-overlay" onMouseDown={handleOverlayMouseDown}>
      {/* جعبه سفید مودال */}
      <div
        ref={dialogRef}
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
      >
        {/* عنوان و دکمه بستن */}
        <div className="modal-header">
          <h3 id={titleId} className="modal-title">
            {title}
          </h3>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="بستن"
          >
            <CloseIcon />
          </button>
        </div>

        {/* محتوای مودال */}
        {children}
      </div>
    </div>
  );
}

export default Modal;
