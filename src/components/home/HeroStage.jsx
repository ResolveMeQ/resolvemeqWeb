import { useEffect, useState } from "react";
import Photo from "./Photo";
import { CardHead, Segmented, SlackMessage, StatusDot } from "./ui";

const STEPS = [
  { label: "Identity verified", value: "okta · matched" },
  { label: "Policy allows action", value: "supervised · approved" },
  { label: "Resetting factors", value: "okta.reset_factors" },
  { label: "Post-check and user confirm", value: "user · confirmed" },
];

// Frame 0 is the bare request; each later frame completes one more step.
const LAST = STEPS.length + 1;

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

export default function HeroStage() {
  const reduced = useReducedMotion();
  const [frame, setFrame] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduced || paused) return undefined;
    const id = window.setTimeout(
      () => setFrame((f) => (f >= LAST ? 0 : f + 1)),
      frame === LAST ? 3600 : frame === 0 ? 1600 : 1900
    );
    return () => window.clearTimeout(id);
  }, [frame, paused, reduced]);

  const f = reduced ? LAST : frame;
  const stateOf = (i) => (i < f - 1 ? "done" : i === f - 1 ? (f === LAST ? "done" : "now") : "next");
  const logged = f === LAST;

  return (
    <div
      className="relative lg:h-[640px]"
      data-mock
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative -mx-5 h-[360px] overflow-hidden sm:-mx-8 sm:h-[460px] lg:absolute lg:inset-y-0 lg:left-16 lg:right-0 lg:mx-0 lg:h-auto lg:rounded-2xl">
        <Photo
          name="technician"
          priority
          alt="Service desk technician working at two monitors (illustrative)"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="h-full w-full object-cover object-[35%_30%] lg:object-[58%_40%]"
        />
      </div>

      <div
        className="ui-card relative z-10 -mt-16 overflow-hidden sm:mx-auto sm:max-w-[460px] lg:absolute lg:bottom-12 lg:left-0 lg:mt-0 lg:w-[440px]"
        role="group"
        aria-label="Sample job: an MFA reset handled from a Slack request"
      >
        <CardHead>job · mfa.reset · #4821</CardHead>
        <SlackMessage className="px-4 pb-3 pt-4 sm:px-5" />
        <ul className="px-4 pb-3 sm:px-5">
          {STEPS.map((s, i) => {
            const st = stateOf(i);
            return (
              <li
                key={s.label}
                className={`grid grid-cols-[22px_1fr] items-center gap-2.5 min-[420px]:grid-cols-[22px_1fr_auto] border-t border-[#EEF0F4] py-2.5 text-[14px] transition-colors duration-300 ${
                  st === "next" ? "text-[#677180]" : "text-[#0C0F14]"
                } ${i === 3 ? "max-sm:hidden" : ""}`}
              >
                <StatusDot state={st} />
                <span className="truncate">{s.label}</span>
                <span className="font-mono text-[11.5px] text-[#5A6573] max-[419px]:hidden">{st === "next" ? "waiting" : s.value}</span>
              </li>
            );
          })}
        </ul>
        <div className="mx-4 mb-4 flex justify-between rounded-[10px] bg-[#F4F6FA] px-3.5 py-3 font-mono text-[12px] text-[#3E4855] sm:mx-5">
          <span>ledger · res_7f3a</span>
          <span className={logged ? "font-medium text-[#0E7A4F]" : ""}>{logged ? "appended" : "pending"}</span>
        </div>
      </div>

      <div className="absolute right-6 top-8 z-10 hidden w-[300px] rounded-[14px] bg-[#0C0F14] p-4 text-[#F4F5F7] shadow-float lg:block">
        <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-cobalt-soft">Policy · mfa.reset</p>
        <p className="mt-1.5 text-[22px] font-semibold tracking-[-0.02em]">Acme Retail</p>
        <div className="mt-3.5">
          <Segmented value="Supervised" />
        </div>
      </div>
    </div>
  );
}
