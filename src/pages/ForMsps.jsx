import { PageSeo } from "../seo/PageSeo";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import Photo from "../components/home/Photo";
import MspHub from "../components/home/MspHub";

const POINTS = [
  {
    title: "Multi-client workspaces",
    text: "Work across client workspaces from one MSP desk. Each client's policy decides what can run.",
  },
  {
    title: "PSA and RMM sync",
    text: "Sync with ConnectWise Manage, Autotask or NinjaOne. NinjaOne CONDITION alerts can open ResolveMeQ tickets. HaloPSA is labelled coming.",
  },
  {
    title: "Escalation with context",
    text: "When policy stops the agent, the handoff carries the job so a person can continue it.",
  },
];

export default function ForMsps() {
  return (
    <main>
      <PageSeo
        title="For MSPs | ResolveMeQ"
        description="Multi-client workspaces for MSP desks, with PSA sync and escalation that carries context."
        path="/for-msps"
      />
      <Container className="pt-8 pb-16 lg:pt-10 lg:pb-20">
        <p className="type-eyebrow mb-3">For MSPs</p>
        <h1 className="type-page-title max-w-3xl">Multi-client workspaces for MSP desks.</h1>
        <p className="type-lede mt-5 max-w-2xl">
          Built for owners, service delivery managers, and service desk leads. After-hours identity tickets are the work it takes first.
        </p>

        <div className="relative mt-14">
          <div className="overflow-hidden rounded-2xl lg:mr-[22%]">
            <Photo
              name="msp-lead"
              alt="IT lead and colleague reviewing a screen in a small MSP office (illustrative)"
              sizes="(min-width: 1024px) 70vw, 100vw"
              className="aspect-[4/3] w-full object-cover object-[25%_50%] lg:aspect-[16/10]"
            />
          </div>
          <div className="relative z-10 -mt-24 px-3 sm:ml-auto sm:max-w-[440px] sm:px-0 lg:absolute lg:right-0 lg:top-1/2 lg:mt-0 lg:w-[440px] lg:-translate-y-1/2" data-mock>
            <MspHub />
          </div>
        </div>

        <ol className="mt-16 divide-y divide-line border-y border-line lg:mt-20">
          {POINTS.map((point, i) => (
            <li key={point.title} className="grid gap-2 py-6 sm:grid-cols-[8rem_1fr] sm:gap-8">
              <span className="font-mono text-[13px] text-brand">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h2 className="text-[18px] font-semibold text-ink">{point.title}</h2>
                <p className="mt-2 max-w-2xl text-[16px] leading-relaxed text-muted">{point.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-wrap gap-3">
          <Button to="/pilot">Run a free replay on your tickets</Button>
          <Button to="/pricing" variant="secondary">
            Pilot pricing
          </Button>
        </div>
      </Container>
    </main>
  );
}
