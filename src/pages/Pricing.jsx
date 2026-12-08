import { PageSeo } from "../seo/PageSeo";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";

export default function Pricing() {
  return (
    <main>
      <PageSeo
        title="Pricing — ResolveMeQ"
        description="ResolveMeQ is pilot-led while we package commercial plans. Request a free ticket replay."
        path="/pricing"
      />
      <Container className="py-16 lg:py-20">
        <p className="type-eyebrow mb-3">Pricing</p>
        <h1 className="type-page-title max-w-3xl">Pilot-led for now. No invented price cards.</h1>
        <p className="type-lede mt-5 max-w-2xl">
          We are not publishing SME seat tiers. Commercial packaging will follow what pilots prove.
          Until then, the offer is a free ticket replay and a scoped pilot.
        </p>

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          <article className="panel p-6 sm:p-8">
            <h2 className="font-display text-2xl text-ink">Free ticket replay</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              We simulate ResolveMeQ against a historical slice of your tickets and return a report.
              No production changes required for the replay itself.
            </p>
            <Button to="/pilot" className="mt-6">
              Request a replay
            </Button>
          </article>
          <article className="panel p-6 sm:p-8">
            <h2 className="font-display text-2xl text-ink">Scoped pilot</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Limited clients, limited action types, supervised dials first. Commercial terms are
              discussed after the replay shows fit. Email{" "}
              <a className="text-brand hover:underline" href="mailto:info@resolvemeq.net">
                info@resolvemeq.net
              </a>
              .
            </p>
            <Button to="/pilot" variant="secondary" className="mt-6">
              Start the conversation
            </Button>
          </article>
        </div>
      </Container>
    </main>
  );
}
