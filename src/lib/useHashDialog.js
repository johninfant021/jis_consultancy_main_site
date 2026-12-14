import { useCallback, useEffect, useRef } from "react";

/**
 * Ties a native <dialog> to a URL hash, so any link with href={hash}
 * opens it. Returns the dialog ref and a close() that also drops the
 * hash from the URL, so the same link can open it again.
 */
export function useHashDialog(hash) {
  const dialogRef = useRef(null);

  const syncWithHash = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (window.location.hash === hash && !dialog.open) dialog.showModal();
    if (window.location.hash !== hash && dialog.open) dialog.close();
  }, [hash]);

  useEffect(() => {
    syncWithHash();
    window.addEventListener("hashchange", syncWithHash);
    return () => window.removeEventListener("hashchange", syncWithHash);
  }, [syncWithHash]);

  const close = useCallback(() => {
    dialogRef.current?.close();
    if (window.location.hash === hash) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }, [hash]);

  // Props for the <dialog>: Esc and clicks on the backdrop both close it.
  const dialogProps = {
    ref: dialogRef,
    onCancel: (event) => {
      event.preventDefault();
      close();
    },
    onClick: (event) => {
      if (event.target === dialogRef.current) close();
    },
  };

  return { dialogRef, close, dialogProps };
}
