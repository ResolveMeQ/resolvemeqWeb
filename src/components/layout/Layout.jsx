import { Suspense, useEffect, useLayoutEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import CookieConsentBanner from "../CookieConsentBanner";
import { SITE_URL } from "../../seo/siteDefaults";

function canonicalHrefForPathname(pathname) {
  let p = pathname && pathname.length ? pathname : "/";
  if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1) || "/";
  const base = SITE_URL.replace(/\/$/, "");
  return p === "/" ? `${base}/` : `${base}${p}`;
}

export default function Layout() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    const el = document.getElementById("rmq-canonical");
    if (!el) return;
    el.setAttribute("href", canonicalHrefForPathname(pathname));
  }, [pathname]);

  useEffect(() => {
    document.getElementById("rmq-h1")?.remove();
    document.getElementById("rmq-seo-body")?.remove();
  }, []);

  useEffect(() => {
    if (hash) {
      const id = hash.replace(/^#/, "");
      const target = document.getElementById(id);
      if (target) {
        requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth", block: "start" }));
      }
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <Header />
      <div className="min-w-0 overflow-x-clip pt-[4.25rem]">
        <Suspense fallback={<div className="min-h-screen" />}>
          <Outlet />
        </Suspense>
      </div>
      <Footer />
      <CookieConsentBanner />
    </>
  );
}
