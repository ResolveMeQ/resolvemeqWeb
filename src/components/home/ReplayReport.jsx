import { Sample } from "./ui";

const TOTAL = 250;
const SPLIT = [
  { label: "Handleable under policy", n: 138, color: "bg-cobalt" },
  { label: "Needs a human", n: 91, color: "bg-[#9AA6B8]" },
  { label: "Blocked by policy", n: 21, color: "bg-[#0C0F14]" },
];
const TYPES = [
  { type: "password.reset", n: 64 },
  { type: "mfa.reset", n: 41 },
  { type: "account.unlock", n: 33 },
];

export default function ReplayReport() {
  return (
    <div className="ui-card w-full overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-[#E8EBF0] px-5 py-3.5 sm:px-6">
        <span className="text-[15px] font-semibold text-[#0C0F14]">Replay report</span>
        <Sample />
      </div>
      <div className="px-5 py-5 sm:px-6">
        <p className="font-mono text-[12px] text-[#5A6573]">{TOTAL} historical tickets · illustrative layout</p>
        <div className="mt-4 flex h-3 overflow-hidden rounded-full" aria-hidden>
          {SPLIT.map((s) => (
            <span key={s.label} className={s.color} style={{ width: `${(s.n / TOTAL) * 100}%` }} />
          ))}
        </div>
        <ul className="mt-5 space-y-2.5">
          {SPLIT.map((s) => (
            <li key={s.label} className="flex items-center gap-3 text-[15px] text-[#0C0F14]">
              <span className={`h-2.5 w-2.5 rounded-sm ${s.color}`} aria-hidden />
              {s.label}
              <span className="ml-auto font-mono text-[14px] font-medium">{s.n}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 rounded-[10px] bg-[#F4F6FA] px-4 py-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#5A6573]">Handleable by type</p>
          {TYPES.map((t) => (
            <div key={t.type} className="mt-2 flex justify-between font-mono text-[13px] text-[#3E4855]">
              <span>{t.type}</span>
              <span>{t.n}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
