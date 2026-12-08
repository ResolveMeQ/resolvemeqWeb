/**
 * Sync SEO for the SPA HTML shell before React hydrates.
 */
(function () {
  var SITE = "https://resolvemeq.net";
  function normPath(p) {
    if (!p) return "/";
    p = String(p).split("?")[0].split("#")[0];
    if (p.length > 1 && p.slice(-1) === "/") p = p.slice(0, -1) || "/";
    return p || "/";
  }
  var path = normPath(window.location.pathname);
  var canonical = SITE + (path === "/" ? "/" : path);

  var BASE = "ResolveMeQ";
  var DEFAULT_TITLE = "ResolveMeQ — Autonomous IT technician for MSPs";
  var DEFAULT_DESC =
    "An autonomous IT technician for managed service providers. It verifies identity, acts within your policy, confirms the fix, and records it in a ledger.";

  var BLOG_H1_BY_SLUG = {
    "how-ai-transforms-it-support": "How AI Is Transforming IT Support in 2025",
    "best-practices-ticket-routing": "Best Practices for Smart Ticket Routing",
    "reducing-support-costs-with-automation": "Reducing Support Costs Without Sacrificing Quality",
    "building-internal-knowledge-base": "Building an Internal Knowledge Base That Actually Gets Used",
    "measuring-it-support-metrics": "The IT Support Metrics That Matter Most",
  };

  var byPath = {
    "/": {
      title: DEFAULT_TITLE,
      desc: DEFAULT_DESC,
      h1: "An autonomous IT technician for MSPs",
    },
    "/how-it-works": {
      title: "How it works — " + BASE,
      desc: "How ResolveMeQ runs an MSP identity job: request, verify, policy, action, confirm, and ledger.",
      h1: "How ResolveMeQ works",
    },
    "/security": {
      title: "Security and trust — " + BASE,
      desc: "Identity is verified first. The client's policy decides what can run. The ledger records the result.",
      h1: "Security and trust",
    },
    "/integrations": {
      title: "Integrations — " + BASE,
      desc: "Slack, Teams, Okta, Google Workspace, Microsoft 365, ConnectWise Manage, and Jira. Roadmap items labeled clearly.",
      h1: "Integrations",
    },
    "/for-msps": {
      title: "For MSPs — " + BASE,
      desc: "Multi-client workspaces for MSP desks, with ConnectWise Manage sync and escalation that carries context.",
      h1: "For MSPs",
    },
    "/pricing": {
      title: "Pricing — " + BASE,
      desc: "ResolveMeQ is pilot-led while we package commercial plans. Request a free ticket replay.",
      h1: "Pricing",
    },
    "/pilot": {
      title: "Pilot request — " + BASE,
      desc: "Request a free ResolveMeQ ticket replay for your MSP. No production changes. Clear report.",
      h1: "Pilot request",
    },
    "/about": {
      title: "About — " + BASE,
      desc: "An early company building an autonomous IT technician for MSPs. Identity is verified first, and the ledger records the result.",
      h1: "About ResolveMeQ",
    },
    "/blog": {
      title: "Blog — " + BASE,
      desc: "Notes on MSP operations, identity automation, and trust. Reviewed journal posts only.",
      h1: "ResolveMeQ Journal",
    },
    "/docs": {
      title: "Documentation — " + BASE,
      desc: "ResolveMeQ product manual for admins, technicians, and partners.",
      h1: "ResolveMeQ Documentation",
    },
    "/privacy": {
      title: "Privacy Policy — " + BASE,
      desc: "How ResolveMeQ collects, uses, and protects personal data.",
      h1: "Privacy Policy",
    },
    "/terms": {
      title: "Terms of Service — " + BASE,
      desc: "Terms governing use of ResolveMeQ websites and software.",
      h1: "Terms of Service",
    },
    "/cookies": {
      title: "Cookie Policy — " + BASE,
      desc: "Cookies and similar technologies used on ResolveMeQ properties.",
      h1: "Cookie Policy",
    },
  };

  var meta = byPath[path];
  if (!meta && path.indexOf("/blog/") === 0) {
    var slug = path.slice("/blog/".length);
    var h1 = BLOG_H1_BY_SLUG[slug] || "ResolveMeQ Journal";
    meta = {
      title: h1 + " — " + BASE + " Journal",
      desc: "From the ResolveMeQ journal.",
      h1: h1,
    };
  }
  if (!meta && path.indexOf("/docs/") === 0) {
    meta = {
      title: "Docs — " + BASE,
      desc: "ResolveMeQ product manual chapter.",
      h1: "ResolveMeQ Docs",
    };
  }
  if (!meta) meta = { title: DEFAULT_TITLE, desc: DEFAULT_DESC, h1: "ResolveMeQ" };

  function upsertMeta(attr, key, value) {
    var sel = attr === "property" ? 'meta[property="' + key + '"]' : 'meta[name="' + key + '"]';
    var el = document.head.querySelector(sel);
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute("content", value);
  }

  document.title = meta.title;
  var can = document.getElementById("rmq-canonical");
  if (can) can.setAttribute("href", canonical);
  upsertMeta("name", "description", meta.desc);
  upsertMeta("property", "og:title", meta.title);
  upsertMeta("property", "og:description", meta.desc);
  upsertMeta("property", "og:url", canonical);
  upsertMeta("name", "twitter:title", meta.title);
  upsertMeta("name", "twitter:description", meta.desc);
  upsertMeta("name", "twitter:url", canonical);

  var h1el = document.getElementById("rmq-h1");
  if (h1el) h1el.textContent = meta.h1 || meta.title;

  var intros = window.__RMQ_SEO_INTROS__ || {};
  var intro = intros[path] || intros["/"] || "";
  var body = document.getElementById("rmq-seo-body");
  if (body && intro) {
    body.innerHTML = String(intro)
      .split(/\n\n+/)
      .map(function (p) {
        return "<p>" + p.replace(/</g, "&lt;").replace(/>/g, "&gt;") + "</p>";
      })
      .join("");
  }
})();
