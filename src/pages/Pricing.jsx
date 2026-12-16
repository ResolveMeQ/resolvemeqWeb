import { PageSeo } from "../seo/PageSeo";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import ReplayReport from "../components/home/ReplayReport";

export default function Pricing() {
  return (
    <main>
      <PageSeo
        title="Pricing | ResolveMeQ"
        description="ResolveMeQ is pilot-led while we package commercial plans. Request a free ticket replay."
        path="/pricing"
      />
      <Container className="grid items-start gap-14 pt-8 pb-16 lg:grid-cols-12 lg:pt-10 lg:pb-20">
        <div className="lg:col-span-6">
          <p className="type-eyebrow mb-3">Pricing</p>
          <h1 className="type-page-title">Pilot-led for now. No invented price cards.</h1>
          <p className="type-lede mt-5 max-w-xl">
            We are not publishing seat tiers. Commercial packaging follows what a replay shows. Until then, the offer is a free ticket replay and a scoped pilot.
          </p>

          <div className="mt-12 divide-y divide-line border-y border-line">
            <div className="py-6">
              <h2 className="text-[20px] font-semibold text-ink">Free ticket replay</h2>
              <p className="mt-2 max-w-lg text-[16px] leading-relaxed text-muted">
                A historical slice of your tickets, and a report of what it would handle, what needs a human, and what policy blocks. No production changes.
              </p>
              <Button to="/pilot" className="mt-5">
                Request a replay
              </Button>
            </div>
            <div className="py-6">
              <h2 className="text-[20px] font-semibold text-ink">Scoped pilot</h2>
              <p className="mt-2 max-w-lg text-[16px] leading-relaxed text-muted">
                Limited clients, limited action types, supervised dials first. Commercial terms come after the replay shows a fit. Email{" "}
                <a className="text-brand hover:underline" href="mailto:info@resolvemeq.net">
                  info@resolvemeq.net
                </a>
                .
              </p>
              <Button to="/pilot" variant="secondary" className="mt-5">
                Start the conversation
              </Button>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-[#E6EAF0] p-5 sm:p-8 lg:col-span-5 lg:col-start-8" data-mock>
          <ReplayReport />
          <p className="mt-4 font-mono text-[12px] uppercase tracking-[0.06em] text-muted">Sample data</p>
        </div>
      </Container>
    </main>
  );
}
