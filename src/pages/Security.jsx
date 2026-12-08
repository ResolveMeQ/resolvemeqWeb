import { PageSeo } from "../seo/PageSeo";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";

const CLAIMS = [
  {
    title: "Recommend vs authorize",
    text: "The agent can recommend. Execution only happens through the policy gate for that client and action type.",
  },
  {
    title: "Default supervised",
    text: "New clients and sensitive actions should start supervised. Autonomy is earned, not assumed.",
  },
  {
    title: "Kill switch",
    text: "Set a client or action dial to Off. Autonomous execution stops for that scope.",
  },
  {
    title: "Demotion on failure",
    text: "Elevated post-check failures can demote autonomy so the system does not keep digging.",
  },
  {
    title: "Encrypted connector credentials",
    text: "Directory and PSA credentials are stored for connector use. Ask during pilot for storage and region details.",
  },
  {
    title: "Append-only ledger",
    text: "Resolution events are written for audit. The marketing site does not claim SOC 2 or ISO certification.",
  },
];

const NOT_YET = [
  "SOC 2 Type II or ISO 27001 certification",
  "Guaranteed uptime percentages",
  "Encryption-at-rest attestations beyond what your deployment and our ops confirm in writing",
  "24/7 staffed human support as a marketed SLA",
];

export default function Security() {
  return (
    <main>
      <PageSeo
        title="Security and trust — ResolveMeQ"
        description="How ResolveMeQ separates recommendation from authorization, defaults to supervised mode, and logs verified resolutions."
        path="/security"
      />
      <Container className="py-16 lg:py-20">
        <p className="type-eyebrow mb-3">Security and trust</p>
        <h1 className="type-page-title max-w-3xl">
          The system that authorizes is not the model that suggests
        </h1>
        <p className="type-lede mt-5 max-w-2xl">
          Trust is a control plane: identity, policy dials, post-checks, and an append-only ledger.
          Plain language below. No compliance theater.
        </p>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {CLAIMS.map((item) => (
            <article key={item.title} className="panel p-6">
              <h2 className="text-lg font-semibold text-ink">{item.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
            </article>
          ))}
        </div>

        <section className="panel mt-14 p-6 sm:p-8">
          <h2 className="font-display text-2xl text-ink">How to turn autonomy off instantly</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted">
            <li>Open the client workspace policy controls.</li>
            <li>Set the relevant action dial to Off, or disable autonomy for the whole client.</li>
            <li>In-flight supervised approvals can be denied. Autonomous execution for that scope stops taking new work.</li>
            <li>Confirm in the ledger that subsequent jobs show policy = off or escalated.</li>
          </ol>
          <p className="mt-4 text-sm text-muted">
            Exact UI labels may evolve. The control is the dial, not a hidden prompt setting.
          </p>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-2xl text-ink">What we do not claim yet</h2>
          <ul className="mt-4 space-y-2">
            {NOT_YET.map((item) => (
              <li key={item} className="text-sm text-muted">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-12">
          <Button to="/pilot">Talk through security on a pilot</Button>
        </div>
      </Container>
    </main>
  );
}
