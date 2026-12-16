import { PageSeo } from "../seo/PageSeo";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import { BrandTitle } from "../components/brand/BrandMark";

const GROUPS = [
  {
    title: "Chat and intake",
    items: [
      { name: "Slack", status: "live", note: "Notify and intake" },
      { name: "Microsoft Teams", status: "live", note: "Notify and intake" },
      { name: "Email", status: "live", note: "Inbound intake" },
      { name: "Web and Partner API", status: "live", note: "Structured intake" },
    ],
  },
  {
    title: "Identity directories",
    items: [
      { name: "Okta", status: "live", note: "Verify, reset, unlock, groups. No license SKUs." },
      { name: "Google Workspace", status: "live", note: "Verify, reset, unsuspend, groups, licenses" },
      { name: "Microsoft 365", status: "live", note: "Verify, reset, re-enable, groups, licenses. MFA is session revoke." },
    ],
  },
  {
    title: "PSA and ticketing",
    items: [
      { name: "ConnectWise Manage", status: "live", note: "Ticket sync" },
      { name: "Jira", status: "live", note: "Escalate sync" },
      { name: "Autotask", status: "live", note: "Ticket sync" },
      { name: "NinjaOne", status: "live", note: "Ticket sync and RMM alerts" },
      { name: "HaloPSA", status: "coming", note: "Roadmap" },
    ],
  },
];

export default function Integrations() {
  return (
    <main>
      <PageSeo
        title="Integrations | ResolveMeQ"
        description="Slack, Teams, Okta, Google Workspace, Microsoft 365, ConnectWise Manage, Autotask, NinjaOne, and Jira. HaloPSA is labeled coming."
        path="/integrations"
      />
      <Container className="pt-8 pb-16 lg:pt-10 lg:pb-20">
        <p className="type-eyebrow mb-3">Integrations</p>
        <h1 className="type-page-title max-w-3xl">
          Connect the channels and directories you already run
        </h1>
        <p className="type-lede mt-5 max-w-2xl">
          Live connectors first. Roadmap tools stay labeled coming until they ship.
        </p>

        <div className="mt-14 space-y-12">
          {GROUPS.map((group) => (
            <section key={group.title}>
              <h2 className="font-display text-2xl text-ink">{group.title}</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item) => (
                  <li key={item.name} className="panel flex items-start justify-between gap-3 p-5">
                    <div>
                      <p className="font-semibold text-ink">
                        <BrandTitle name={item.name} />
                      </p>
                      <p className="mt-1 text-sm text-muted">{item.note}</p>
                    </div>
                    <span className="flex shrink-0 items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${item.status === "live" ? "bg-success" : "border border-muted"}`}
                        aria-hidden
                      />
                      {item.status === "live" ? "Live" : "Coming"}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="mt-12">
          <Button to="/docs/integrations" variant="secondary">
            Read integration docs
          </Button>
        </div>
      </Container>
    </main>
  );
}
