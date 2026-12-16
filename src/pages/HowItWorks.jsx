import { PageSeo } from "../seo/PageSeo";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import { StackedBeats } from "../components/home/JobSequence";

const STEPS = [
  "A request arrives from Slack, Teams, email, web or API.",
  "It becomes a structured job. ConnectWise Manage, Autotask or NinjaOne can stay in sync.",
  "Identity is verified before anything runs, against Okta, Google Workspace or Microsoft 365.",
  "The client's policy decides: off, supervised or autonomous. Supervised waits for a technician.",
  "Only allowed actions execute.",
  "The fix is checked. A reply is a confirmation. Silence after the verification window is counted separately.",
  "The ledger records it.",
];

export default function HowItWorks() {
  return (
    <main>
      <PageSeo
        title="How it works | ResolveMeQ"
        description="How ResolveMeQ runs an MSP identity job: request, verify, policy, action, confirm, and ledger."
        path="/how-it-works"
      />
      <Container className="pt-8 pb-16 lg:pt-10 lg:pb-20">
        <p className="type-eyebrow mb-3">How it works</p>
        <h1 className="type-page-title max-w-3xl">One path. The dial changes who approves, not the sequence.</h1>
        <p className="type-lede mt-5 max-w-2xl">
          Same sequence under every dial setting. The check and the ledger line are listed separately.
        </p>
        <ol className="mt-12 max-w-3xl divide-y divide-line border-y border-line">
          {STEPS.map((step, i) => (
            <li key={step} className="flex gap-4 py-4 text-[17px] leading-snug text-ink">
              <span className="pt-0.5 font-mono text-[13px] text-brand">{String(i + 1).padStart(2, "0")}</span>
              {step}
            </li>
          ))}
        </ol>
        <div className="mt-16">
          <StackedBeats numbered={false} />
        </div>
        <p className="mt-6 font-mono text-[12px] uppercase tracking-[0.06em] text-muted">
          Sample data. This example ends in a user confirmation. Silence is counted separately.
        </p>
        <div className="mt-12 flex flex-wrap gap-3">
          <Button to="/pilot">Run a free replay on your tickets</Button>
          <Button to="/security" variant="secondary">
            Security and trust
          </Button>
        </div>
      </Container>
    </main>
  );
}
