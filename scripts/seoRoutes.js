/**
 * Shared route list + SEO fields for post-build prerender.
 */
const SITE = "https://resolvemeq.net";
const OG_IMAGE = `${SITE}/assets/og-image.png`;
const TWITTER_IMAGE = `${SITE}/assets/twitter-image.png`;

const BASE = "ResolveMeQ";

const MARKETING_PAGES = [
  {
    path: "/",
    title: "ResolveMeQ — Autonomous IT technician for MSPs",
    description:
      "An autonomous IT technician for managed service providers. It verifies identity, acts within your policy, confirms the fix, and records it in a ledger.",
    h1: "ResolveMeQ",
    priority: "1.0",
  },
  {
    path: "/how-it-works",
    title: `How it works — ${BASE}`,
    description:
      "How ResolveMeQ runs an MSP identity job: request, verify, policy, action, confirm, and ledger.",
    h1: "How ResolveMeQ works",
  },
  {
    path: "/security",
    title: `Security and trust — ${BASE}`,
    description:
      "Identity is verified first. The client's policy decides what can run. The ledger records the result.",
    h1: "Security and trust",
  },
  {
    path: "/integrations",
    title: `Integrations — ${BASE}`,
    description:
      "Slack, Teams, Okta, Google Workspace, Microsoft 365, ConnectWise Manage, and Jira. Roadmap items labeled clearly.",
    h1: "Integrations",
  },
  {
    path: "/for-msps",
    title: `For MSPs — ${BASE}`,
    description:
      "Multi-client workspaces for MSP desks, with ConnectWise Manage sync and escalation that carries context.",
    h1: "For MSPs",
  },
  {
    path: "/pricing",
    title: `Pricing — ${BASE}`,
    description:
      "ResolveMeQ is pilot-led while we package commercial plans. Request a free ticket replay.",
    h1: "Pricing",
  },
  {
    path: "/pilot",
    title: `Pilot request — ${BASE}`,
    description:
      "Request a free ResolveMeQ ticket replay for your MSP. No production changes. Clear report.",
    h1: "Pilot request",
  },
  {
    path: "/about",
    title: `About — ${BASE}`,
    description:
      "An early company building an autonomous IT technician for MSPs. Identity is verified first, and the ledger records the result.",
    h1: "About ResolveMeQ",
  },
  {
    path: "/blog",
    title: `Blog — ${BASE}`,
    description: "Notes on MSP operations, identity automation, and trust. Reviewed journal posts only.",
    h1: "ResolveMeQ Journal",
  },
  {
    path: "/docs",
    title: `Documentation — ${BASE}`,
    description:
      "ResolveMeQ product manual: tickets, workflows, automation, integrations, MSP mode, security audit log, and Partner API.",
    h1: "ResolveMeQ Documentation",
  },
  {
    path: "/privacy",
    title: `Privacy Policy — ${BASE}`,
    description: "How ResolveMeQ collects, uses, and protects personal data.",
    h1: "Privacy Policy",
  },
  {
    path: "/terms",
    title: `Terms of Service — ${BASE}`,
    description: "Terms governing use of ResolveMeQ websites and software.",
    h1: "Terms of Service",
  },
  {
    path: "/cookies",
    title: `Cookie Policy — ${BASE}`,
    description: "Cookies and similar technologies used on ResolveMeQ properties.",
    h1: "Cookie Policy",
  },
];

const DOC_CHAPTERS = [
  { slug: "overview", title: "Platform overview" },
  { slug: "getting-started", title: "Getting started" },
  { slug: "tickets-and-ai", title: "Tickets and AI chat" },
  { slug: "knowledge-base", title: "Knowledge base" },
  { slug: "workflows", title: "Workflows" },
  { slug: "automation-rules", title: "Automation rules" },
  { slug: "integrations", title: "Integrations" },
  { slug: "analytics", title: "Analytics" },
  { slug: "msp-mode", title: "MSP mode" },
  { slug: "workspace-permissions", title: "Workspace permissions" },
  { slug: "security-and-audit", title: "Security and audit" },
  { slug: "partner-api", title: "Partner API" },
];

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function loadIntros() {
  const fs = require("fs");
  const path = require("path");
  const file = path.join(__dirname, "..", "public", "seo-intros.js");
  if (!fs.existsSync(file)) return {};
  const raw = fs.readFileSync(file, "utf8");
  const match = raw.match(/window\.__RMQ_SEO_INTROS__\s*=\s*(\{[\s\S]*?\});/);
  if (!match) return {};
  try {
    // eslint-disable-next-line no-new-func
    return Function(`"use strict"; return (${match[1]});`)();
  } catch (_) {
    return {};
  }
}

function paragraphsToHtml(text) {
  const parts = String(text || "")
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
  return parts.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
}

module.exports = {
  SITE,
  BASE,
  OG_IMAGE,
  TWITTER_IMAGE,
  MARKETING_PAGES,
  DOC_CHAPTERS,
  escapeHtml,
  loadIntros,
  paragraphsToHtml,
};
