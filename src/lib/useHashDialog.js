import { useCallback, useEffect, useRef } from "react";

/**
 * Ties a native <dialog> to a URL hash, so any link with href={hash}
 * opens it, and the browser's Back and Forward buttons close and reopen it.
 *
 * Returns the dialog ref, a close() for buttons inside the dialog, and props
 * to spread on the <dialog>.
 */
export function useHashDialog(hash) {
  const dialogRef = useRef(null);
  // True when the hash entry was added by in-page navigation (a link, Back or
  // Forward), so closing can step back in history instead of stacking entries.
  const openedByNavigationRef = useRef(false);

  const syncWithHash = useCallback(
    (fromNavigation) => {
      const dialog = dialogRef.current;
      if (!dialog) return;
      if (window.location.hash === hash && !dialog.open) {
        openedByNavigationRef.current = fromNavigation;
        dialog.showModal();
      }
      if (window.location.hash !== hash && dialog.open) dialog.close();
    },
    [hash]
  );

  useEffect(() => {
    syncWithHash(false);
    const onHashChange = () => syncWithHash(true);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [syncWithHash]);

  const close = useCallback(() => {
    dialogRef.current?.close();
    if (window.location.hash !== hash) return;
    if (openedByNavigationRef.current) {
      // Drop the hash entry, so Back does not land on a closed dialog's URL
      // and Forward reopens it.
      openedByNavigationRef.current = false;
      history.back();
    } else {
      // Arrived with the hash in the URL: remove it without leaving the site.
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }, [hash]);

  const dialogProps = {
    ref: dialogRef,
    // Esc and clicks on the backdrop both close it.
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
