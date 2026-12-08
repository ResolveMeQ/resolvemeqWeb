/**
 * Subscribe & Contact API client for the marketing site.
 * Spec: ResolveMeQ/docs/api/MARKETING_API.md
 */

import { env } from "../lib/env";

function trimSlash(s) {
  return (s || "").replace(/\/+$/, "");
}

function defaultApiOrigin() {
  return import.meta.env.DEV ? "http://localhost:8000" : "https://api.resolvemeq.net";
}

function resolveApiOrigin() {
  const fromEnv = trimSlash(env("API_ORIGIN") || env("PUBLIC_API_URL") || "");
  if (fromEnv) return fromEnv;
  return defaultApiOrigin();
}

const marketingDisabled =
  env("MARKETING_API_DISABLED") === "true" || env("MARKETING_API_DISABLED") === "1";

function resolveSubscribeUrl() {
  if (marketingDisabled) return null;
  const explicit = env("SUBSCRIBE_API_URL").trim();
  if (explicit) return explicit;
  return `${resolveApiOrigin()}/api/subscribe`;
}

function resolveContactUrl() {
  if (marketingDisabled) return null;
  const explicit = env("CONTACT_API_URL").trim();
  if (explicit) return explicit;
  return `${resolveApiOrigin()}/api/contact`;
}

export const getSubscribeApiUrl = () => resolveSubscribeUrl();
export const getContactApiUrl = () => resolveContactUrl();
export const isSubscribeApiConfigured = () => Boolean(getSubscribeApiUrl());
export const isContactApiConfigured = () => Boolean(getContactApiUrl());

function getErrorMessage(res, data, fallback) {
  if (res.status >= 500) return "Server error. Please try again.";
  return data?.error || data?.message || fallback;
}

export const subscribeNewsletter = async (email, { honeypot = "" } = {}) => {
  if (honeypot) return { ok: false, error: "Unable to subscribe." };
  const SUBSCRIBE_URL = getSubscribeApiUrl();
  if (!SUBSCRIBE_URL) {
    return {
      ok: false,
      error: "Subscription is temporarily unavailable. Email info@resolvemeq.net.",
    };
  }

  try {
    const res = await fetch(SUBSCRIBE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email.trim().toLowerCase() }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok) return { ok: true, ...data };
    return { ok: false, error: getErrorMessage(res, data, "Subscription failed") };
  } catch (_err) {
    return {
      ok: false,
      error: "Could not reach the server. Email info@resolvemeq.net or try again later.",
    };
  }
};

export const submitContactRequest = async (
  { email, companySize, message = "", intent = "pilot", honeypot = "" } = {}
) => {
  if (honeypot) return { ok: false, error: "Unable to submit." };
  const CONTACT_URL = getContactApiUrl();
  if (!CONTACT_URL) {
    return {
      ok: false,
      error: "Form is temporarily unavailable. Email info@resolvemeq.net with your request.",
    };
  }

  try {
    const res = await fetch(CONTACT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: email.trim().toLowerCase(),
        company_size: companySize,
        message: message || undefined,
        intent,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok) return { ok: true, ...data };
    return { ok: false, error: getErrorMessage(res, data, "Request failed") };
  } catch (_err) {
    return {
      ok: false,
      error: "Could not reach the server. Email info@resolvemeq.net or try again later.",
    };
  }
};
