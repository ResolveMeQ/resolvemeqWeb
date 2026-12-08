// Small product-UI primitives shared by the home page visuals. These render
// fixed light "app" surfaces in both site themes, like screenshots would.

export function StatusDot({ state }) {
  if (state === "done") {
    return (
      <span className="grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-[#E3F1EA]" aria-hidden>
        <svg viewBox="0 0 12 12" className="h-2.5 w-2.5">
          <path d="M2.5 6.2 5 8.5 9.5 3.8" fill="none" stroke="#0E7A4F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    );
  }
  if (state === "now") {
    return (
      <span className="grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full border-2 border-cobalt" aria-hidden>
        <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />
      </span>
    );
  }
  if (state === "blocked") {
    return (
      <span className="grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-[#FBE9E7]" aria-hidden>
        <svg viewBox="0 0 12 12" className="h-2.5 w-2.5">
          <path d="M3.5 3.5 8.5 8.5M8.5 3.5 3.5 8.5" stroke="#B42318" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </span>
    );
  }
  return <span className="h-[18px] w-[18px] shrink-0 rounded-full border-2 border-[#CCD2DB]" aria-hidden />;
}

export function Sample({ className = "" }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-[#DFE3EA] px-2 py-0.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#3E4855] ${className}`}
    >
      Sample data
    </span>
  );
}

export function CardHead({ children, sample = true }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-[#E8EBF0] px-4 py-3 sm:px-5">
      <span className="truncate font-mono text-[12px] text-[#5A6573]">{children}</span>
      {sample && <Sample />}
    </div>
  );
}

export function SlackMessage({ className = "" }) {
  return (
    <div className={`flex gap-3 ${className}`}>
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#DCE2EA] text-[13px] font-semibold text-[#3E4855]">
        JR
      </span>
      <div className="min-w-0">
        <p className="text-[13px] text-[#5A6573]">
          <b className="mr-1.5 font-semibold text-[#0C0F14]">Jordan R.</b>Slack · 08:42
        </p>
        <p className="mt-0.5 text-[16px] leading-snug text-[#0C0F14]">Locked out of Okta. Can you reset my MFA?</p>
      </div>
    </div>
  );
}

export function Segmented({ value, size = "md", dark = true, delay = 0 }) {
  const options = ["Off", "Supervised", "Autonomous"];
  const idx = options.indexOf(value);
  const big = size === "lg";
  return (
    <div
      className={`relative grid grid-cols-3 rounded-[10px] p-1 ${dark ? "bg-[#1B2029]" : "bg-[#EEF1F5]"} ${
        big ? "text-[13px] sm:text-[15px]" : "text-[12.5px]"
      }`}
    >
      <span
        className={`absolute bottom-1 top-1 rounded-[7px] transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] ${
          dark ? "bg-[#F4F5F7]" : "bg-white shadow-sm"
        }`}
        style={{
          left: 4,
          width: "calc((100% - 8px) / 3)",
          transform: `translateX(${idx * 100}%)`,
          transitionDelay: `${delay}ms`,
        }}
        aria-hidden
      />
      {options.map((o) => (
        <span
          key={o}
          className={`relative z-10 whitespace-nowrap px-1 text-center font-medium transition-colors duration-500 ${big ? "py-2.5 sm:py-3" : "py-1.5"} ${
            o === value ? "text-[#0C0F14] font-semibold" : dark ? "text-[#AEB6C2]" : "text-[#5A6573]"
          }`}
        >
          {o}
        </span>
      ))}
    </div>
  );
}
