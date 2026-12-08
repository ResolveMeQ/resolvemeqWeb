import { PageSeo } from "../seo/PageSeo";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";

export default function ForMsps() {
  return (
    <main>
      <PageSeo
        title="For MSPs — ResolveMeQ"
        description="ResolveMeQ for managed service providers: multi-client workspaces, PSA sync, earned autonomy, and verified closes."
        path="/for-msps"
      />
      <Container className="py-16 lg:py-20">
        <p className="type-eyebrow mb-3">For MSPs</p>
        <h1 className="type-page-title max-w-3xl">
          Built for owners, service delivery managers, and service desk leads
        </h1>
        <p className="type-lede mt-5 max-w-2xl">
          You already measure tickets per technician, after-hours coverage, and messy client
          onboarding. ResolveMeQ sits in that world. It is not a generic SME helpdesk skin.
        </p>

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {[
            {
              title: "Multi-client isolation",
              text: "Parent MSP workspace with isolated client data, policies, and ledgers.",
            },
            {
              title: "PSA-aware operations",
              text: "ConnectWise Manage sync today. Keep the system of record your techs live in.",
            },
            {
              title: "Client-by-client dials",
              text: "Conservative clients stay supervised. Mature runbooks can earn autonomy per action.",
            },
          ].map((card) => (
            <article key={card.title} className="panel p-6">
              <h2 className="text-lg font-semibold text-ink">{card.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{card.text}</p>
            </article>
          ))}
        </div>

        <section className="mt-16 max-w-3xl">
          <h2 className="font-display text-2xl text-ink">Vocabulary we respect</h2>
          <p className="type-body mt-4">
            L1 identity work, PSA boards, RMM adjacent alerts, escalation with SLA, and client
            onboarding. We use those words because that is the job. We do not pretend we replace your
            entire NOC on day one.
          </p>
        </section>

        <div className="mt-12 flex flex-wrap gap-3">
          <Button to="/pilot">Request a free ticket replay</Button>
          <Button to="/pricing" variant="secondary">
            Pilot pricing
          </Button>
        </div>
      </Container>
    </main>
  );
}
