import { Link } from "react-router-dom";
import { PageSeo } from "../seo/PageSeo";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import Photo from "../components/home/Photo";

const STAGE = [
  { k: "Stage", v: "Pre-customer. No logos, ratings, or savings figures." },
  { k: "Pilot", v: "A free replay on historical tickets, then a scoped trial with supervised dials." },
  { k: "Contact", v: "info@resolvemeq.net" },
];

export default function About() {
  return (
    <main>
      <PageSeo
        title="About | ResolveMeQ"
        description="ResolveMeQ is an early company building an autonomous IT technician for MSPs. Identity is verified first, and the ledger records the result."
        path="/about"
      />
      <Container className="grid items-start gap-14 pt-8 pb-16 lg:grid-cols-12 lg:pt-10 lg:pb-20">
        <div className="lg:col-span-6">
          <p className="type-eyebrow mb-3">About</p>
          <h1 className="type-page-title">An early company, for MSP desks that need proof.</h1>
          <div className="mt-6 max-w-xl space-y-4 text-[17px] leading-relaxed text-muted">
            <p>
              ResolveMeQ is an autonomous IT technician for MSPs. It resets passwords and MFA, unlocks accounts, onboards users, and updates groups or licenses where the directory supports it. Identity is verified first. Each client's policy sets the dial.
            </p>
            <p>
              Routine identity tickets should not consume the best technicians, and automation without a check is another risk. Nyuydine Bill is building it. There are no customers to count yet.
            </p>
            <p>
              A pilot starts as a free replay on a historical slice of tickets. Nothing in production changes for that replay. A scoped trial, if it follows, begins with supervised dials.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/pilot">Run a free replay on your tickets</Button>
            <Button to="/blog" variant="secondary">
              Read the journal
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <Photo
            name="technician"
            alt="Service desk technician at two monitors (illustrative)"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-[4/3] w-full rounded-2xl object-cover object-[35%_30%]"
          />
          <p className="mt-3 font-mono text-[12px] uppercase tracking-[0.06em] text-muted">Illustrative. Not a portrait.</p>
          <dl className="mt-8 divide-y divide-line border-y border-line">
            {STAGE.map((row) => (
              <div key={row.k} className="grid gap-1 py-4 sm:grid-cols-[6.5rem_1fr] sm:gap-4">
                <dt className="font-mono text-[12px] uppercase tracking-[0.06em] text-muted">{row.k}</dt>
                <dd className="text-[16px] leading-relaxed text-ink">
                  {row.k === "Contact" ? (
                    <a className="text-brand hover:underline" href="mailto:info@resolvemeq.net">
                      {row.v}
                    </a>
                  ) : (
                    row.v
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-[15px] text-muted">
            Notes on the work are in the{" "}
            <Link to="/blog" className="text-brand hover:underline">
              journal
            </Link>
            .
          </p>
        </div>
      </Container>
    </main>
  );
}
