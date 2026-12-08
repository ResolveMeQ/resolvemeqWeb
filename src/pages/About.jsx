import { PageSeo } from "../seo/PageSeo";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";

export default function About() {
  return (
    <main>
      <PageSeo
        title="About — ResolveMeQ"
        description="ResolveMeQ builds an autonomous IT technician for MSPs, centered on identity verification, earned autonomy, and verified resolutions."
        path="/about"
      />
      <Container className="py-16 lg:py-20">
        <p className="type-eyebrow mb-3">About</p>
        <h1 className="type-page-title max-w-3xl">Resolve Me Quickly, for MSP desks that need proof</h1>
        <div className="mt-8 max-w-2xl space-y-4 type-body">
          <p>
            ResolveMeQ exists because routine identity work should not consume your best technicians,
            and automation without proof is just another risk.
          </p>
          <p>
            We are early. We do not publish fake customer logos or invented savings stats. The product
            ships tickets, policies, directory actions, verified closes, and an audit ledger. The
            website should say only that.
          </p>
          <p>
            Contact:{" "}
            <a className="text-brand hover:underline" href="mailto:info@resolvemeq.net">
              info@resolvemeq.net
            </a>
          </p>
        </div>
        <div className="mt-10">
          <Button to="/pilot">Request a pilot conversation</Button>
        </div>
      </Container>
    </main>
  );
}
