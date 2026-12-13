import { useCallback, useEffect, useRef } from "react";
import { X } from "lucide-react";

const HASH = "#privacy";

// Opens whenever the URL hash is #privacy, so any link can use href="#privacy".
function PrivacyNotice() {
  const dialogRef = useRef(null);

  const syncWithHash = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (window.location.hash === HASH && !dialog.open) dialog.showModal();
    if (window.location.hash !== HASH && dialog.open) dialog.close();
  }, []);

  useEffect(() => {
    syncWithHash();
    window.addEventListener("hashchange", syncWithHash);
    return () => window.removeEventListener("hashchange", syncWithHash);
  }, [syncWithHash]);

  // Every way of closing goes through here, so #privacy is always dropped
  // from the URL and the same link can open the notice again.
  const close = () => {
    dialogRef.current?.close();
    if (window.location.hash === HASH) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onCancel={(event) => {
        // Esc key
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        // Clicking the backdrop (outside the panel) closes the dialog.
        if (event.target === dialogRef.current) close();
      }}
      aria-labelledby="privacy-title"
      className="m-auto w-[min(42rem,calc(100%-2rem))] max-h-[85vh] rounded-lg p-0 text-slate-700 shadow-2xl backdrop:bg-cyan-950/60"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 id="privacy-title" className="text-2xl font-black text-cyan-900">
            Privacy Policy
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label="Close privacy policy"
            className="rounded-md p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-cyan-900"
          >
            <X size={20} />
          </button>
        </div>
        <p className="mt-1 text-xs text-slate-500">Last updated: 13 December 2026</p>

        <div className="mt-6 space-y-5 text-sm leading-7">
          <section>
            <h3 className="font-bold text-cyan-900">What we collect</h3>
            <p>
              When you use the contact form, we collect your name, email address, phone number, the
              subject and your message. We do not use analytics or advertising cookies on this website.
            </p>
          </section>
          <section>
            <h3 className="font-bold text-cyan-900">How we use it</h3>
            <p>
              We use these details to respond to your enquiry about hiring, training, deployment or our
              programmes.
            </p>
          </section>
          <section>
            <h3 className="font-bold text-cyan-900">Where it is stored</h3>
            <p>
              Form submissions are saved to a Google Sheet managed by JIS Consultancy and sent to our team
              by email using Google services. The website loads its font from Google Fonts.
            </p>
          </section>
          <section>
            <h3 className="font-bold text-cyan-900">Your choices</h3>
            <p>
              To access, correct or delete the information you have sent us, email{" "}
              <a href="mailto:info@jisconsultancy.com" className="font-semibold text-cyan-700 underline">
                info@jisconsultancy.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </dialog>
  );
}

export default PrivacyNotice;
