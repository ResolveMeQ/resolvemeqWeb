import { useEffect, useRef, useState } from "react";
import { Segmented, StatusDot } from "./ui";

const ACTIONS = [
  { action: "password.reset", mode: "Autonomous" },
  { action: "mfa.reset", mode: "Supervised" },
  { action: "account.unlock", mode: "Autonomous" },
  { action: "offboarding.revoke", mode: "Off" },
];

export default function TrustDial() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative" data-mock>
      <div className="rounded-2xl border border-white/10 bg-[#141922] p-5 pb-14 sm:p-7 sm:pb-14 lg:pb-28">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-cobalt-soft">Autonomy policy</p>
            <p className="mt-1.5 text-[24px] font-semibold tracking-[-0.02em] text-[#F4F5F7] sm:text-[30px]">Acme Retail</p>
          </div>
          <span className="rounded-full border border-white/15 px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#AEB6C2]">
            Sample data
          </span>
        </div>
        <ul className="mt-6 space-y-3">
          {ACTIONS.map((a, i) => (
            <li key={a.action} className="grid items-center gap-2.5 sm:grid-cols-[10.5rem_1fr] sm:gap-4">
              <span className="font-mono text-[13px] text-[#C9D0DA]">{a.action}</span>
              <Segmented value={shown ? a.mode : "Off"} size="lg" delay={i * 90} />
            </li>
          ))}
        </ul>
      </div>

      <div
        className={`ui-card relative -mt-8 ml-auto mr-3 w-[min(340px,88%)] p-5 lg:absolute lg:mr-0 lg:mt-0 transition-all delay-300 duration-700 ease-out lg:-bottom-16 lg:-right-4 ${
          shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#5A6573]">Verify requester</p>
        <div className="mt-3 flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#DCE2EA] text-[13px] font-semibold text-[#3E4855]">JR</span>
          <div>
            <p className="text-[15px] font-semibold text-[#0C0F14]">Jordan R.</p>
            <p className="font-mono text-[12px] text-[#5A6573]">okta · matched</p>
          </div>
        </div>
        <p className="mt-4 flex items-center gap-2 border-t border-[#EEF0F4] pt-3 text-[14px] text-[#0C0F14]">
          <StatusDot state="done" /> Verified before any action
        </p>
      </div>
    </div>
  );
}
