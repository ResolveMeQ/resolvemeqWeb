import { PageSeo } from "../seo/PageSeo";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";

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
      { name: "Okta", status: "live", note: "Verify and act" },
      { name: "Google Workspace", status: "live", note: "Verify and act" },
      { name: "Microsoft 365", status: "live", note: "Verify and act" },
    ],
  },
  {
    title: "PSA and ticketing",
    items: [
      { name: "ConnectWise Manage", status: "live", note: "Sync" },
      { name: "Jira", status: "live", note: "Escalate sync" },
      { name: "Autotask", status: "coming", note: "Roadmap" },
      { name: "HaloPSA", status: "coming", note: "Roadmap" },
      { name: "NinjaOne", status: "coming", note: "Roadmap" },
    ],
  },
];

export default function Integrations() {
  return (
    <main>
      <PageSeo
        title="Integrations — ResolveMeQ"
        description="Slack, Teams, Okta, Google Workspace, Microsoft 365, ConnectWise Manage, and Jira. Roadmap items labeled clearly."
        path="/integrations"
      />
      <Container className="py-16 lg:py-20">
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
                      <p className="font-semibold text-ink">{item.name}</p>
                      <p className="mt-1 text-sm text-muted">{item.note}</p>
                    </div>
                    <span
                      className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                        item.status === "live"
                          ? "bg-success/10 text-success"
                          : "bg-warning/10 text-warning"
                      }`}
                    >
                      {item.status}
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
