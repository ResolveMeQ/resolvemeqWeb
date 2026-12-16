import { useState } from "react";
import { PageSeo } from "../seo/PageSeo";
import Container from "../components/ui/Container";
import { submitContactRequest, isContactApiConfigured } from "../api/subscribeContact";
import { trackEvent } from "../utils/analytics";

export default function Pilot() {
  const [email, setEmail] = useState("");
  const [companySize, setCompanySize] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!isContactApiConfigured()) {
      setError("Form is temporarily unavailable. Email info@resolvemeq.net with your request.");
      return;
    }
    setStatus("loading");
    const result = await submitContactRequest({
      email,
      companySize,
      message,
      intent: "pilot_replay",
      honeypot,
    });
    if (result.ok) {
      trackEvent("pilot_form_submit", { method: "api" });
      setStatus("success");
      setEmail("");
      setCompanySize("");
      setMessage("");
      return;
    }
    setStatus("idle");
    setError(result.error || "Request failed.");
  };

  return (
    <main>
      <PageSeo
        title="Pilot request | ResolveMeQ"
        description="Request a free ResolveMeQ ticket replay for your MSP. No production changes. Clear report."
        path="/pilot"
      />
      <Container className="grid gap-12 pt-8 pb-16 lg:grid-cols-12 lg:pt-10 lg:pb-20">
        <div className="lg:col-span-5">
          <p className="type-eyebrow mb-3">Pilot</p>
          <h1 className="type-page-title">Run a free replay on your tickets.</h1>
          <p className="type-lede mt-5">
            Send a work email. We follow up about a historical ticket slice and return a report.
          </p>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            <li className="py-4 text-[16px] leading-relaxed text-ink">No production changes for the replay.</li>
            <li className="py-4 text-[16px] leading-relaxed text-ink">Supervised dials before any live autonomy.</li>
            <li className="py-4 text-[16px] leading-relaxed text-ink">
              Or write to{" "}
              <a className="text-brand hover:underline" href="mailto:info@resolvemeq.net">
                info@resolvemeq.net
              </a>
              .
            </li>
          </ul>
        </div>

        <div className="rounded-2xl bg-[#E6EAF0] p-5 sm:p-8 lg:col-span-6 lg:col-start-7">
          <div className="ui-card p-6 sm:p-8">
          {status === "success" ? (
            <div role="status">
              <h2 className="font-display text-2xl text-ink">Request received</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                We will reply at the email you provided. If you do not hear back within two business
                days, write to info@resolvemeq.net.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5" noValidate>
              <div>
                <label htmlFor="pilot-email" className="mb-2 block text-sm font-medium text-ink">
                  Work email
                </label>
                <input
                  id="pilot-email"
                  type="email"
                  required
                  autoComplete="email"
                  className="input-field"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="pilot-size" className="mb-2 block text-sm font-medium text-ink">
                  MSP size
                </label>
                <select
                  id="pilot-size"
                  required
                  className="input-field"
                  value={companySize}
                  onChange={(e) => setCompanySize(e.target.value)}
                >
                  <option value="">Select range</option>
                  <option value="1-10-techs">1–10 technicians</option>
                  <option value="11-40-techs">11–40 technicians</option>
                  <option value="41-100-techs">41–100 technicians</option>
                  <option value="100+-techs">100+ technicians</option>
                </select>
              </div>
              <div>
                <label htmlFor="pilot-message" className="mb-2 block text-sm font-medium text-ink">
                  Notes (optional)
                </label>
                <textarea
                  id="pilot-message"
                  rows={4}
                  className="input-field h-auto py-3"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="PSA, identity stack, ticket volume band"
                />
              </div>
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
              {error && <p className="text-sm text-danger">{error}</p>}
              <button
                type="submit"
                className="btn-primary w-full disabled:opacity-60"
                disabled={status === "loading"}
              >
                {status === "loading" ? "Sending…" : "Request free ticket replay"}
              </button>
            </form>
          )}
          </div>
        </div>
      </Container>
    </main>
  );
}
