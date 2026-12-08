import { Sample, StatusDot } from "./ui";
import { BrandMark } from "../brand/BrandMark";

const CLIENTS = [
  { name: "Acme Retail", open: 3, mode: "Supervised" },
  { name: "Bluebird Legal", open: 1, mode: "Autonomous" },
  { name: "Cedar Dental", open: 0, mode: "Autonomous" },
  { name: "Pinewood Clinic", open: 2, mode: "Off" },
];

export default function MspHub() {
  return (
    <div className="ui-card w-full overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-[#E8EBF0] px-5 py-3.5">
        <span className="text-[15px] font-semibold text-[#0C0F14]">Northside IT · clients</span>
        <Sample />
      </div>
      <ul className="px-5">
        {CLIENTS.map((c) => (
          <li key={c.name} className="grid grid-cols-[1fr_auto] items-center gap-3 border-b border-[#EEF0F4] py-3 text-[14px] sm:grid-cols-[1fr_auto_auto] sm:gap-4">
            <span className="min-w-0">
              <span className="block truncate font-medium text-[#0C0F14]">{c.name}</span>
              <span className="font-mono text-[11.5px] text-[#5A6573] sm:hidden">{c.open} open</span>
            </span>
            <span className="hidden font-mono text-[12px] text-[#5A6573] sm:inline">{c.open} open</span>
            <span className="w-[6.5rem] rounded-md bg-[#EEF1F5] px-2 py-1 text-center text-[12px] font-medium text-[#3E4855]">
              {c.mode}
            </span>
          </li>
        ))}
      </ul>
      <div className="space-y-2.5 px-5 py-4">
        <p className="flex items-center gap-2.5 text-[14px] text-[#0C0F14]">
          <StatusDot state="done" />
          <BrandMark name="ConnectWise Manage" className="h-4 w-4" />
          ConnectWise Manage
          <span className="ml-auto font-mono text-[12px] text-[#5A6573]">synced</span>
        </p>
        <div className="rounded-[10px] bg-[#FFF1EB] px-3.5 py-3 text-[14px] text-[#0C0F14]">
          <p className="font-medium">Escalated to Sam K.</p>
          <p className="mt-0.5 font-mono text-[12px] text-[#5A6573]">offboarding.revoke · policy off · context attached</p>
        </div>
      </div>
    </div>
  );
}
