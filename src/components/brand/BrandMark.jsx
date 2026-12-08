import { SiSlack, SiOkta, SiGoogle, SiJira } from "react-icons/si";
import { BsMicrosoftTeams } from "react-icons/bs";

function Microsoft({ className }) {
  return (
    <svg viewBox="0 0 23 23" className={className} aria-hidden>
      <rect width="10" height="10" fill="#F25022" />
      <rect x="12" width="10" height="10" fill="#7FBA00" />
      <rect y="12" width="10" height="10" fill="#00A4EF" />
      <rect x="12" y="12" width="10" height="10" fill="#FFB900" />
    </svg>
  );
}

function ConnectWise({ className }) {
  return (
    <svg viewBox="0 0 140.75 147.21" className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M70.34,47.2c-2.27-.84-19.42-6.81-19.42-6.81,0,0,.63-2.68,2-5.2,0,0,16.33,7.51,21.04,9.72,4.71,2.21,5.27,6.49,5.18,9.38-.09,2.83-.59,4.94.25,8.94.84,4,4.69,7.25,4.69,7.25-.89,1.84-1.34,3.42-1.34,3.42-8.28-6.95-7.29-12.8-6.88-18.99.41-6.19-3.26-6.88-5.52-7.72ZM103.9,70.98c.21.38.4.78.57,1.2l-2.77,1.25,2.2-2.45ZM105.33,75.52l-2.65-.47,2.37-1.04c.11.48.21.99.29,1.51ZM96.46,81.35l-1.54,2.43v-8.38c1.69-.51,10.52-7.21,10.4-12.7-2.53.77-4.56,2.5-6.12,4.45-2.36-.81-6.2-.81-8.56,0-1.56-1.95-3.58-3.68-6.12-4.45.23,2.44,1.37,4.61,2.81,6.44-1.82,1.82-2.79,4.58-3.01,8.26l-.03.52-.46-.39-2.42-2.03c-3.21-2.69-5.38-5.48-6.61-8.48-.23-.57-.43-1.15-.6-1.74-.92-3.27-.69-6.36-.48-9.35.03-.37.05-.75.08-1.12.27-4.1-1.41-4.69-3.54-5.43l-32.13-11.26-.05.15c-.49,1.53-1.71,5.65-2.4,10.96,5.08,1.34,22.97,6.05,22.97,6.05h-23.46c-.09,3.24.11,6.69.79,10.12,3.56-.14,15.6-.6,15.6-.6l-13.38,7.71c1.47,3.3,3.56,6.42,6.48,9.14l8.6-6.57-4.73,9.51c.19.15.38.3.57.44,6.18,3.86,14.92,6.32,27.15,6.33-6.25,9.41-11.08,20.66-11.08,20.66h5.81s2.69-6.74,4.59-10.6c-1.21,6.8-1.47,10.6-1.47,10.6h20.34s-2.02-3.48-4.16-6.51c8.09-6.19,14.09-14.37,15.15-24.08h0c.03-.31.04-.54.04-.54-1.61,1.44-4.35,3.28-9.04.46ZM90.76,78.66c-1.23,0-2.22-.99-2.22-2.22,0-.69.32-1.31.82-1.72,2.04-.03,3.21,1.28,3.62,1.85-.07,1.17-1.03,2.09-2.22,2.09ZM101.31,76.44c0,1.23-.99,2.22-2.22,2.22s-2.15-.93-2.22-2.09c.41-.57,1.58-1.89,3.62-1.85.5.41.82,1.03.82,1.72ZM105.56,79.42l-2.48-2.42,2.44.5c.03.61.05,1.28.04,1.92Z"
      />
    </svg>
  );
}

function Halo({ className }) {
  return (
    <svg viewBox="0 0 67.19 68.45" className={className} aria-hidden>
      <path
        fill="#00ceff"
        fillRule="evenodd"
        d="M33.6,0c22.84,0,33.59,12.06,33.6,34.22,0,22.16-10.75,34.23-33.6,34.23-22.85,0-33.6-12.07-33.6-34.23C0,12.06,10.75,0,33.6,0ZM33.6,15.07c-6.47,0-11.15,1.72-14.21,4.91-3.06,3.19-4.58,7.97-4.58,14.25,0,5.5,1.23,11.32,5.49,15.09.26.23.41.55.41.89v7.32c0,.91.98,1.48,1.77,1.04l9.15-5.07c.2-.11.44-.16.67-.14.43.03.86.02,1.29.02,6.47,0,11.15-1.71,14.21-4.89,3.06-3.19,4.58-7.97,4.58-14.25s-1.52-11.06-4.58-14.25c-3.06-3.19-7.73-4.91-14.21-4.91Z"
      />
    </svg>
  );
}

const MARKS = {
  Slack: { Icon: SiSlack, color: "#4A154B" },
  Teams: { Icon: BsMicrosoftTeams, color: "#6264A7" },
  "Microsoft Teams": { Icon: BsMicrosoftTeams, color: "#6264A7" },
  Okta: { Icon: SiOkta, color: "#007DC1" },
  "Google Workspace": { Icon: SiGoogle, color: "#4285F4" },
  "Microsoft 365": { Icon: Microsoft },
  "ConnectWise Manage": { Icon: ConnectWise, color: "currentColor" },
  Jira: { Icon: SiJira, color: "#2684FF" },
  HaloPSA: { Icon: Halo },
};

export function BrandMark({ name, className = "h-5 w-5", mono = false }) {
  if (name === "NinjaOne") {
    return <img src="/integrations/ninjaone.svg" alt="" className={`${className} w-auto object-contain`} />;
  }
  const mark = MARKS[name];
  if (!mark) return null;
  const Icon = mark.Icon;
  return <Icon className={className} style={mono ? undefined : mark.color ? { color: mark.color } : undefined} aria-hidden />;
}

export function BrandTitle({ name, className = "" }) {
  if (name === "NinjaOne") {
    return <img src="/integrations/ninjaone.svg" alt="NinjaOne" className="h-5 w-auto max-w-full" />;
  }
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <BrandMark name={name} className="h-5 w-5 shrink-0" />
      <span>{name}</span>
    </span>
  );
}
