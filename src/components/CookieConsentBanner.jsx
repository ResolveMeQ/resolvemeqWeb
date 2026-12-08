import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  applyGtagConsent,
  CONSENT_ANALYTICS,
  CONSENT_ESSENTIAL,
  COOKIE_CONSENT_OPEN_EVENT,
  getStoredConsent,
  setStoredConsent,
} from "../consent/cookieConsentStorage";

export default function CookieConsentBanner() {
  const [visible, setVisible] = useState(() => getStoredConsent() === null);

  useEffect(() => {
    const onOpen = () => setVisible(true);
    window.addEventListener(COOKIE_CONSENT_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(COOKIE_CONSENT_OPEN_EVENT, onOpen);
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--consent-banner-space",
      visible ? "7.5rem" : "0px"
    );
    return () => {
      document.documentElement.style.setProperty("--consent-banner-space", "0px");
    };
  }, [visible]);

  const choose = useCallback((choice) => {
    setStoredConsent(choice);
    applyGtagConsent(choice);
    setVisible(false);
  }, []);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-heading"
      aria-describedby="cookie-consent-desc"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:px-4"
    >
      <div className="pointer-events-auto mx-auto flex max-w-4xl flex-col gap-3 rounded-xl border border-line bg-paper/95 p-3 shadow-panel backdrop-blur-md sm:flex-row sm:items-center sm:p-4">
        <div className="min-w-0 flex-1">
          <h2 id="cookie-consent-heading" className="text-sm font-semibold tracking-tight text-ink">
            Cookies and privacy
          </h2>
          <p id="cookie-consent-desc" className="mt-1 text-xs leading-relaxed text-muted">
            Essential cookies keep the site working. Analytics is optional.{" "}
            <Link to="/cookies" className="font-medium text-brand underline-offset-2 hover:underline">
              Cookie Policy
            </Link>
            .
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={() => choose(CONSENT_ESSENTIAL)}
            className="rounded-lg border border-line px-3 py-2 text-sm font-medium text-ink hover:bg-ink/5"
          >
            Essential only
          </button>
          <button
            type="button"
            onClick={() => choose(CONSENT_ANALYTICS)}
            className="btn-primary"
          >
            Accept analytics
          </button>
        </div>
      </div>
    </div>
  );
}
