import { PageSeo } from "../seo/PageSeo";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import HeroDemo from "../components/home/HeroDemo";

const PHASES = [
  {
    title: "Intake",
    items: [
      "Tickets arrive from Slack, Microsoft Teams, email, web, or API.",
      "ResolveMeQ normalizes the request into a structured job.",
      "PSA sync can keep ConnectWise Manage in the loop.",
    ],
  },
  {
    title: "Trust checks",
    items: [
      "Identity is verified in Okta, Google Workspace, or Microsoft 365 before directory actions.",
      "The action policy dial for that client is evaluated: off, supervised, or autonomous.",
      "Supervised jobs wait for an allowed path. Off jobs stop.",
    ],
  },
  {
    title: "Execution and proof",
    items: [
      "Allowed actions run against the directory or workflow step.",
      "Post-checks confirm state. User confirmation is preferred when the policy requires it.",
      "Confirmation by silence is tracked separately from explicit confirmation.",
      "The resolution ledger appends the evidence trail.",
    ],
  },
];

export default function HowItWorks() {
  return (
    <main>
      <PageSeo
        title="How it works — ResolveMeQ"
        description="How ResolveMeQ runs an MSP identity job: request, verify, authorize, act, confirm, and log."
        path="/how-it-works"
      />
      <Container className="py-16 lg:py-20">
        <p className="type-eyebrow mb-3">How it works</p>
        <h1 className="type-page-title max-w-3xl">
          From Slack ask to ledger line, with identity and policy in the middle
        </h1>
        <p className="type-lede mt-5 max-w-2xl">
          The product is not a chatbot bolted onto your queue. It is a technician path with gates.
        </p>
        <div className="mt-12">
          <HeroDemo />
        </div>
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {PHASES.map((phase) => (
            <section key={phase.title} className="panel p-6">
              <h2 className="font-display text-2xl text-ink">{phase.title}</h2>
              <ul className="mt-4 space-y-3">
                {phase.items.map((item) => (
                  <li key={item} className="text-sm leading-relaxed text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-3">
          <Button to="/pilot">Run a free replay on your tickets</Button>
          <Button to="/security" variant="secondary">
            Security model
          </Button>
        </div>
      </Container>
    </main>
  );
}
