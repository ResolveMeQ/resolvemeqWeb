import { useEffect, useState } from "react";

const STEPS = [
  {
    id: "request",
    label: "Request",
    title: "Slack message",
    detail: "Employee: Reset my MFA on Okta.",
  },
  {
    id: "identify",
    label: "Identify",
    title: "Ticket opened",
    detail: "Channel Slack · Category identity · Sample ticket #4821",
  },
  {
    id: "verify",
    label: "Verify",
    title: "Identity matched",
    detail: "Directory: Okta user jordan@acme.client",
  },
  {
    id: "authorize",
    label: "Authorize",
    title: "Policy gate",
    detail: "Action mfa.reset · Mode Supervised · Approved by runbook",
  },
  {
    id: "act",
    label: "Act",
    title: "Directory action",
    detail: "Okta lifecycle reset_factors executed",
  },
  {
    id: "confirm",
    label: "Confirm",
    title: "Post-check + user",
    detail: "Factors cleared. User replied: That fixed it.",
  },
  {
    id: "log",
    label: "Log",
    title: "Ledger entry",
    detail: "Append-only resolution event · Sample ID res_7f3a",
  },
];

export default function HeroDemo() {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reduced || paused) return undefined;
    const id = window.setInterval(() => {
      setStep((s) => (s + 1) % STEPS.length);
    }, 1600);
    return () => window.clearInterval(id);
  }, [paused, reduced]);

  const active = reduced ? STEPS.length - 1 : step;
  const current = STEPS[active];

  return (
    <div
      className="panel relative overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Sample ResolveMeQ job flow demonstration"
    >
      <div className="flex items-center justify-between border-b border-line px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <span className="sample-badge">Sample data</span>
          <span className="font-mono text-xs text-muted">job · mfa.reset</span>
        </div>
        <span className="text-xs text-muted">
          {reduced ? "Static frame" : paused ? "Paused" : "Looping"}
        </span>
      </div>

      <div className="grid gap-0 lg:grid-cols-[11rem_1fr]">
        <ol className="border-b border-line lg:border-b-0 lg:border-r">
          {STEPS.map((item, index) => {
            const isActive = index === active;
            const done = index < active;
            return (
              <li
                key={item.id}
                className={`border-b border-line px-4 py-2.5 last:border-b-0 ${
                  isActive ? "bg-brand/5" : ""
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full font-mono text-[10px] ${
                      isActive
                        ? "bg-brand text-brand-fg"
                        : done
                          ? "bg-success/15 text-success"
                          : "bg-ink/5 text-muted"
                    }`}
                    aria-hidden
                  >
                    {index + 1}
                  </span>
                  <span
                    className={`text-xs font-medium ${isActive ? "text-ink" : "text-muted"}`}
                  >
                    {item.label}
                  </span>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="flex min-h-[18rem] flex-col justify-between p-5 sm:p-6">
          <div>
            <p className="type-eyebrow mb-2">{current.label}</p>
            <h3 className="font-display text-2xl text-ink">{current.title}</h3>
            <p className="mt-3 max-w-md font-mono text-sm leading-relaxed text-muted">
              {current.detail}
            </p>
          </div>

          <div className="mt-8 rounded-lg border border-line bg-paper p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Audit preview
              </span>
              <span className="sample-badge">Sample</span>
            </div>
            <div className="space-y-1.5 font-mono text-xs text-ink/80">
              <p>identity: verified</p>
              <p>policy: supervised → allowed</p>
              <p>post_check: factors_reset</p>
              <p>user_confirm: explicit</p>
              <p className={active === STEPS.length - 1 ? "text-success" : "text-muted"}>
                ledger: {active === STEPS.length - 1 ? "appended res_7f3a" : "pending"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
