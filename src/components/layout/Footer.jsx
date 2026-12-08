import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import { Logo } from "../brand/Logo";
import Container from "../ui/Container";
import { subscribeNewsletter } from "../../api/subscribeContact";
import { trackEvent } from "../../utils/analytics";
import { openCookieConsentUi } from "../../consent/cookieConsentStorage";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { name: "How it works", to: "/how-it-works" },
      { name: "Security", to: "/security" },
      { name: "Integrations", to: "/integrations" },
      { name: "For MSPs", to: "/for-msps" },
      { name: "Pricing", to: "/pricing" },
      { name: "Docs", to: "/docs" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About", to: "/about" },
      { name: "Blog", to: "/blog" },
      { name: "Pilot", to: "/pilot" },
      { name: "App", href: "https://app.resolvemeq.net" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy", to: "/privacy" },
      { name: "Terms", to: "/terms" },
      { name: "Cookies", to: "/cookies" },
    ],
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const onSubscribe = async (e) => {
    e.preventDefault();
    setError("");
    setStatus("loading");
    const result = await subscribeNewsletter(email, { honeypot });
    if (result.ok) {
      trackEvent("newsletter_subscribe", { placement: "footer" });
      setEmail("");
      setStatus("success");
      return;
    }
    setStatus("idle");
    setError(result.error || "Subscription failed.");
  };

  return (
    <footer className="border-t border-line bg-paper">
      <section
        id="newsletter"
        className="scroll-mt-24 border-b border-line bg-white/50 dark:bg-white/[0.02]"
      >
        <Container className="grid gap-8 py-14 md:grid-cols-12 md:items-end">
          <div className="md:col-span-5">
            <p className="type-eyebrow mb-3">Newsletter</p>
            <h2 className="type-section text-2xl sm:text-3xl">Stay updated on what we ship</h2>
            <p className="type-body mt-3 max-w-md">
              Product notes for MSP operators. Low frequency. No fluff.
            </p>
          </div>
          <div className="md:col-span-7">
            {status === "success" ? (
              <div className="panel flex items-start gap-3 p-4" role="status">
                <FiCheck className="mt-0.5 h-5 w-5 text-success" aria-hidden />
                <div>
                  <p className="font-medium text-ink">You are subscribed</p>
                  <p className="type-body mt-1">Watch for the next note.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubscribe} className="space-y-3" noValidate>
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Work email"
                    className="input-field sm:flex-1"
                  />
                  <input
                    type="text"
                    name="company_website"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="btn-primary shrink-0 disabled:opacity-60"
                  >
                    {status === "loading" ? "Joining…" : "Subscribe"}
                    <FiArrowRight className="h-4 w-4" aria-hidden />
                  </button>
                </div>
                {error && <p className="text-sm text-danger">{error}</p>}
              </form>
            )}
          </div>
        </Container>
      </section>

      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo />
            <p className="type-body mt-4 max-w-sm">
              An autonomous IT technician for MSPs. It verifies the person, proves the fix, and
              writes the ledger.
            </p>
            <p className="mt-4 text-sm text-muted">
              <a className="hover:text-ink" href="mailto:info@resolvemeq.net">
                info@resolvemeq.net
              </a>
            </p>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-ink">{col.title}</h3>
              <ul className="mt-4 space-y-2">
                {col.links.map((link) => (
                  <li key={link.name}>
                    {link.href ? (
                      <a
                        href={link.href}
                        className="text-sm text-muted hover:text-ink"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.name}
                      </a>
                    ) : (
                      <Link to={link.to} className="text-sm text-muted hover:text-ink">
                        {link.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ResolveMeQ. Resolve Me Quickly.</p>
          <button
            type="button"
            onClick={() => openCookieConsentUi()}
            className="text-left hover:text-ink sm:text-right"
          >
            Cookie settings
          </button>
        </div>
      </Container>
    </footer>
  );
}
