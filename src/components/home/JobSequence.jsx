import { useEffect, useRef, useState } from "react";
import { CardHead, Segmented, SlackMessage, StatusDot } from "./ui";
import { BrandMark } from "../brand/BrandMark";

const BEATS = [
  "A request arrives from Slack, Teams, email, web or API.",
  "It becomes a structured job.",
  "Identity is verified before anything runs.",
  "The client's policy decides: off, supervised or autonomous.",
  "Only allowed actions execute.",
  "The fix is checked. A reply is a confirmation. Silence is counted separately.",
];

function Row({ state, label, value, muted }) {
  return (
    <li
      className={`grid grid-cols-[22px_1fr_auto] items-center gap-3 border-t border-[#EEF0F4] py-3 text-[15px] first:border-t-0 ${
        muted ? "text-[#677180]" : "text-[#0C0F14]"
      }`}
    >
      <StatusDot state={state} />
      <span className={muted ? "line-through decoration-[#B9C0CA]" : ""}>{label}</span>
      <span className="font-mono text-[12px] text-[#5A6573]">{value}</span>
    </li>
  );
}

function KV({ k, v }) {
  return (
    <div className="grid grid-cols-[6.5rem_1fr] gap-3 border-t border-[#EEF0F4] py-2.5 font-mono text-[13px] first:border-t-0 sm:grid-cols-[7.5rem_1fr]">
      <span className="text-[#5A6573]">{k}</span>
      <span className="truncate text-[#0C0F14]">{v}</span>
    </div>
  );
}

const VISUALS = [
  function Request() {
    return (
      <div className="ui-card w-full max-w-[480px] overflow-hidden">
        <div className="flex flex-wrap gap-1.5 border-b border-[#E8EBF0] px-5 py-3.5">
          {["Slack", "Teams", "Email", "Web", "API"].map((c) => (
            <span
              key={c}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[11.5px] ${
                c === "Slack" ? "bg-[#0C0F14] text-white" : "bg-[#EEF1F5] text-[#5A6573]"
              }`}
            >
              <BrandMark name={c} mono={c === "Slack"} className="h-3 w-3" />
              {c}
            </span>
          ))}
        </div>
        <SlackMessage className="px-5 py-5" />
      </div>
    );
  },
  function Job() {
    return (
      <div className="ui-card w-full max-w-[480px] overflow-hidden">
        <CardHead>job · #4821</CardHead>
        <div className="px-5 pb-4 pt-1">
          <KV k="type" v="mfa.reset" />
          <KV k="requester" v="jordan.r@acmeretail.example" />
          <KV k="client" v="Acme Retail" />
          <KV k="channel" v="slack" />
          <KV k="directory" v="okta" />
        </div>
      </div>
    );
  },
  function Verify() {
    return (
      <div className="ui-card w-full max-w-[480px] overflow-hidden">
        <CardHead>verify · requester</CardHead>
        <ul className="px-5 pb-2 pt-1">
          <Row state="done" label="Requester matched in Okta" value="matched" />
          <Row state="done" label="Account state checked" value="active" />
        </ul>
        <div className="mx-5 mb-5 rounded-[10px] bg-[#E8EDFF] px-4 py-3 text-[14px] font-medium text-[#1F3BCC]">
          Verified. Directory actions can now be considered.
        </div>
      </div>
    );
  },
  function Policy() {
    return (
      <div className="w-full max-w-[480px] rounded-2xl bg-[#0C0F14] p-5 text-[#F4F5F7] shadow-float">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-cobalt-soft">Policy · mfa.reset</p>
            <p className="mt-1.5 whitespace-nowrap text-[22px] font-semibold tracking-[-0.02em] sm:text-[26px]">Acme Retail</p>
          </div>
          <span className="shrink-0 whitespace-nowrap rounded-full border border-white/15 px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#AEB6C2]">
            Sample data
          </span>
        </div>
        <div className="mt-5">
          <Segmented value="Supervised" size="lg" />
        </div>
        <p className="mt-4 flex items-center gap-2 text-[14px] text-[#C9D0DA]">
          <StatusDot state="done" /> Technician approval received
        </p>
      </div>
    );
  },
  function Act() {
    return (
      <div className="ui-card w-full max-w-[480px] overflow-hidden">
        <CardHead>actions · okta</CardHead>
        <ul className="px-5 pb-4 pt-1">
          <Row state="done" label="reset_factors" value="allowed · executed" />
          <Row state="blocked" label="deactivate_user" value="not in policy" muted />
          <Row state="blocked" label="change_groups" value="not in policy" muted />
        </ul>
      </div>
    );
  },
  function ConfirmLog() {
    return (
      <div className="ui-card w-full max-w-[480px] overflow-hidden">
        <CardHead>post-check · ledger</CardHead>
        <ul className="px-5 pt-1">
          <Row state="done" label="Factors cleared in Okta" value="checked" />
        </ul>
        <div className="mx-5 my-3 flex justify-end">
          <p className="max-w-[80%] rounded-[14px] rounded-br-[4px] bg-[#EEF1F5] px-3.5 py-2.5 text-[15px] text-[#0C0F14]">
            That worked, thanks.
          </p>
        </div>
        <div className="mx-5 mb-5 grid grid-cols-[1fr_auto] gap-y-1 rounded-[10px] bg-[#F4F6FA] px-4 py-3 font-mono text-[12px] text-[#3E4855]">
          <span>ledger · res_7f3a</span>
          <span className="font-medium text-[#0E7A4F]">appended</span>
          <span className="col-span-2 text-[#5A6573]">mfa.reset · verified · supervised · user confirmed</span>
        </div>
      </div>
    );
  },
];

function Stage({ active }) {
  return (
    <div className="relative h-full min-h-[520px] overflow-hidden rounded-2xl bg-[#E6EAF0]" data-mock>
      <div className="absolute left-5 top-5 z-10 font-mono text-[12px] text-[#5A6573]">
        {String(active + 1).padStart(2, "0")} / 06
      </div>
      {VISUALS.map((V, i) => (
        <div
          key={i}
          className={`absolute inset-0 flex items-center justify-center p-10 transition-all duration-500 ease-out ${
            i === active ? "translate-y-0 opacity-100" : i < active ? "-translate-y-4 opacity-0" : "translate-y-4 opacity-0"
          }`}
          aria-hidden={i !== active}
        >
          <div className="flex w-full justify-center xl:scale-[1.14] 2xl:scale-[1.22]">
            <V />
          </div>
        </div>
      ))}
      <div className="absolute inset-x-5 bottom-5 grid grid-cols-6 gap-1.5" aria-hidden>
        {VISUALS.map((_, i) => (
          <span
            key={i}
            className={`h-1 rounded-full transition-colors duration-500 ${i <= active ? "bg-cobalt" : "bg-[#C9D0DA]"}`}
          />
        ))}
      </div>
    </div>
  );
}

export function StackedBeats({ numbered = true }) {
  return (
    <ol className="space-y-10">
      {BEATS.map((b, i) => {
        const V = VISUALS[i];
        return (
          <li key={b}>
            <p className="flex gap-3 text-[18px] font-medium leading-snug text-ink">
              {numbered && (
                <span className="pt-0.5 font-mono text-[13px] text-brand">{String(i + 1).padStart(2, "0")}</span>
              )}
              {b}
            </p>
            <div className="mt-4 flex justify-center rounded-2xl bg-[#E6EAF0] px-4 py-8 sm:px-10" data-mock>
              <V />
            </div>
          </li>
        );
      })}
    </ol>
  );
}

const DESKTOP_QUERY = "(min-width: 1024px)";

function useIsDesktop() {
  const [desktop, setDesktop] = useState(
    () => typeof window !== "undefined" && window.matchMedia(DESKTOP_QUERY).matches
  );
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onChange = () => setDesktop(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return desktop;
}

export default function JobSequence() {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  const desktop = useIsDesktop();

  useEffect(() => {
    if (!desktop) return undefined;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const span = r.height - window.innerHeight;
        const p = Math.min(Math.max(-r.top / span, 0), 0.9999);
        setActive(Math.floor(p * BEATS.length));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [desktop]);

  const goTo = (i) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (span * (i + 0.5)) / BEATS.length, behavior: "smooth" });
  };

  const intro = (
    <>
      <h2 className="type-section">How a job runs</h2>
      <p className="type-lede mt-4 max-w-lg">One path. Same sequence under every dial setting.</p>
    </>
  );

  return (
    <section aria-label="How a job runs" className="border-b border-line">

      {desktop ? (
      <div ref={ref} className="relative" style={{ height: `${BEATS.length * 70 + 100}vh` }}>
        <div className="sticky top-[4.25rem] flex h-[calc(100vh-4.25rem)] items-center">
          <div className="mx-auto grid w-full max-w-content grid-cols-12 gap-10 px-10">
            <div className="col-span-5 flex flex-col justify-center">
              {intro}
              <ol className="mt-10 border-l border-line">
                {BEATS.map((b, i) => (
                  <li key={b}>
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      className={`-ml-px flex w-full gap-4 border-l-2 py-3 pl-5 text-left transition-colors ${
                        i === active ? "border-cobalt text-ink" : "border-transparent text-muted hover:text-ink"
                      }`}
                      aria-current={i === active ? "step" : undefined}
                    >
                      <span className={`font-mono text-[13px] ${i === active ? "text-brand" : ""}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className={`text-[17px] leading-snug ${i === active ? "font-medium" : ""}`}>{b}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
            <div className="col-span-7 h-[min(640px,calc(100vh-9rem))]">
              <Stage active={active} />
            </div>
          </div>
        </div>
      </div>
      ) : (
      <div className="mx-auto max-w-content px-5 py-20 sm:px-8">
        {intro}
        <div className="mt-10">
          <StackedBeats />
        </div>
      </div>
      )}
    </section>
  );
}
