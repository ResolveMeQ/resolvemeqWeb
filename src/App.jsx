import { lazy } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { ThemeProvider } from "./context/ThemeContext";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";

const HowItWorks = lazy(() => import("./pages/HowItWorks"));
const Security = lazy(() => import("./pages/Security"));
const Integrations = lazy(() => import("./pages/Integrations"));
const ForMsps = lazy(() => import("./pages/ForMsps"));
const Pricing = lazy(() => import("./pages/Pricing"));
const Pilot = lazy(() => import("./pages/Pilot"));
const About = lazy(() => import("./pages/About"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const Docs = lazy(() => import("./pages/Docs"));
const DocsArticle = lazy(() => import("./pages/DocsArticle"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const CookiePolicy = lazy(() => import("./pages/CookiePolicy"));
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="how-it-works" element={<HowItWorks />} />
              <Route path="security" element={<Security />} />
              <Route path="integrations" element={<Integrations />} />
              <Route path="for-msps" element={<ForMsps />} />
              <Route path="pricing" element={<Pricing />} />
              <Route path="pilot" element={<Pilot />} />
              <Route path="about" element={<About />} />
              <Route path="blog" element={<Blog />} />
              <Route path="blog/:slug" element={<BlogPost />} />
              <Route path="docs" element={<Docs />} />
              <Route path="docs/:slug" element={<DocsArticle />} />
              <Route path="privacy" element={<PrivacyPolicy />} />
              <Route path="terms" element={<TermsOfService />} />
              <Route path="cookies" element={<CookiePolicy />} />

              {/* Preserved SEO equity redirects (client-side; Netlify also 301s) */}
              <Route path="features" element={<Navigate to="/how-it-works" replace />} />
              <Route path="workflow" element={<Navigate to="/how-it-works" replace />} />
              <Route path="solutions" element={<Navigate to="/for-msps" replace />} />
              <Route path="faq" element={<Navigate to="/#faq" replace />} />
              <Route path="contact" element={<Navigate to="/pilot" replace />} />
              <Route path="newsletter" element={<Navigate to="/#newsletter" replace />} />

              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </HelmetProvider>
  );
}

export default App;
