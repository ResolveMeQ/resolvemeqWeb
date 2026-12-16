import { PageSeo } from "../seo/PageSeo";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import TrustDial from "../components/home/TrustDial";

const CLAIMS = [
  {
    title: "Recommend, then authorize",
    text: "The agent can recommend. Only actions the client's policy allows execute.",
  },
  {
    title: "You set the dial",
    text: "Each client and action type is off, supervised, or autonomous. Supervised means a technician approves first.",
  },
  {
    title: "Off means it stops",
    text: "Set the client or action dial to Off. Nothing runs for that action until you change it back.",
  },
  {
    title: "Proof, then the ledger",
    text: "The fix is checked. A reply is a confirmation. Silence after the verification window is counted separately, and the ledger records which one happened.",
  },
];

const NOT_YET = [
  "SOC 2 Type II or ISO 27001 certification",
  "Guaranteed uptime",
  "Encryption-at-rest claims",
  "A staffed support SLA",
];

export default function Security() {
  return (
    <main>
      <PageSeo
        title="Security and trust | ResolveMeQ"
        description="Identity is verified first. The client's policy decides what can run. The ledger records the result."
        path="/security"
      />
      <section className="border-b border-line">
        <Container className="pt-8 pb-16 lg:pt-10 lg:pb-20">
          <p className="type-eyebrow mb-3">Security and trust</p>
          <h1 className="type-page-title max-w-3xl">You decide how much it can do.</h1>
          <p className="type-lede mt-5 max-w-2xl">
            Verify the person. Honor the dial. Prove the fix. Write the ledger.
          </p>
        </Container>
      </section>

      <section className="dark bg-surface-dark text-on-dark">
        <Container className="grid items-center gap-14 py-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
          <ol className="divide-y divide-white/10 border-y border-white/10 lg:col-span-5">
            {CLAIMS.map((item, i) => (
              <li key={item.title} className="py-5">
                <p className="font-mono text-[12px] text-cobalt-soft">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="mt-2 text-[18px] font-semibold text-[#F4F5F7]">{item.title}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-[#AEB6C2]">{item.text}</p>
              </li>
            ))}
          </ol>
          <div className="lg:col-span-7 lg:pb-16">
            <TrustDial />
          </div>
        </Container>
      </section>

      <section className="border-b border-line">
        <Container className="grid gap-10 py-16 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-5">
            <h2 className="type-section">What we do not claim</h2>
            <p className="type-lede mt-5">
              Directory credentials are stored for connector use. Ask about region and retention during a pilot.
            </p>
            <Button to="/pilot" className="mt-8">
              Run a free replay on your tickets
            </Button>
          </div>
          <ul className="divide-y divide-line border-y border-line lg:col-span-6 lg:col-start-7">
            {NOT_YET.map((item) => (
              <li key={item} className="py-4 text-[17px] text-ink">
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </main>
  );
}
