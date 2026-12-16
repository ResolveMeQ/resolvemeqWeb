import { Link } from "react-router-dom";
import { FiArrowRight, FiBook, FiClock } from "react-icons/fi";
import { PageSeo } from "../seo/PageSeo";
import Container from "../components/ui/Container";
import { MANUAL_CATEGORIES, PRODUCT_MANUAL } from "../data/productManual";

export default function Docs() {
  const grouped = MANUAL_CATEGORIES.map((cat) => ({
    ...cat,
    chapters: PRODUCT_MANUAL.filter((ch) => ch.category === cat.id),
  }));

  return (
    <main>
      <PageSeo
        title="Documentation | ResolveMeQ"
        description="ResolveMeQ product manual: tickets, workflows, automation, integrations, MSP mode, security audit log, and Partner API."
        path="/docs"
        socialTitle="Documentation | ResolveMeQ"
      />
      <Container className="max-w-5xl pt-8 pb-16 lg:pt-10 lg:pb-20">
        <p className="type-eyebrow mb-3">Documentation</p>
        <h1 className="type-page-title">ResolveMeQ product manual</h1>
        <p className="type-lede mt-5 max-w-3xl">
          Setup and operations guidance for admins, technicians, and integration partners.
        </p>
        <a
          href="https://app.resolvemeq.net"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
        >
          Open the app
          <FiArrowRight className="h-4 w-4" />
        </a>

        <div className="mt-14 space-y-12">
          {grouped.map((section) => (
            <section key={section.id}>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-muted mb-4">
                {section.label}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {section.chapters.map((ch) => (
                  <Link
                    key={ch.slug}
                    to={`/docs/${ch.slug}`}
                    className="panel group block p-6 transition-colors hover:border-brand/40"
                  >
                    <div className="mb-3 flex items-start gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-paper text-muted">
                        <FiBook className="h-5 w-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-base font-semibold text-ink group-hover:text-brand">
                          {ch.title}
                        </h3>
                        <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
                          <FiClock className="h-3.5 w-3.5" />
                          {ch.readMinutes} min read
                        </p>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed text-muted">{ch.description}</p>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </main>
  );
}
