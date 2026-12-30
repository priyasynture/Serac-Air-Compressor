'use client';
import { useEffect, useRef } from 'react';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), select:not([disabled]), textarea:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Shared accessibility hook for modal dialogs and slide-over drawers:
 * - Locks background page scroll while open
 * - Captures trigger element and restores focus on close
 * - Moves initial focus inside the dialog
 * - Traps Tab / Shift+Tab navigation and handles Escape dismissal
 */
export function useDialogA11y(isOpen, containerRef, onClose, options = {}) {
  const { initialFocusRef = null, returnFocusRef = null } = options;
  const fallbackTriggerRef = useRef(null);

  useEffect(() => {
    if (!isOpen || typeof document === 'undefined') return undefined;

    fallbackTriggerRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const getFocusable = () =>
      Array.from(containerRef.current?.querySelectorAll(FOCUSABLE_SELECTOR) || []).filter(
        (el) => el.offsetParent !== null || el === document.activeElement
      );

    const frameId = window.requestAnimationFrame(() => {
      if (initialFocusRef?.current) {
        initialFocusRef.current.focus();
      } else {
        getFocusable()[0]?.focus();
      }
    });

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose?.();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusables = getFocusable();
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(frameId);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);

      const targetToRestore = returnFocusRef?.current || fallbackTriggerRef.current;
      targetToRestore?.focus?.();
    };
  }, [isOpen, containerRef, onClose, initialFocusRef, returnFocusRef]);
}
