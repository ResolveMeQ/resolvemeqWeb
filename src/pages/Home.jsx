import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { PageSeo } from "../seo/PageSeo";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "../seo/siteDefaults";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import Photo from "../components/home/Photo";
import HeroStage from "../components/home/HeroStage";
import JobSequence from "../components/home/JobSequence";
import TrustDial from "../components/home/TrustDial";
import MspHub from "../components/home/MspHub";
import ReplayReport from "../components/home/ReplayReport";
import { trackEvent } from "../utils/analytics";
import { BrandTitle } from "../components/brand/BrandMark";

const INTEGRATIONS = [
  { name: "Slack", live: true },
  { name: "Microsoft Teams", live: true },
  { name: "Okta", live: true },
  { name: "Google Workspace", live: true },
  { name: "Microsoft 365", live: true },
  { name: "ConnectWise Manage", live: true },
  { name: "Jira", live: true },
  { name: "Autotask", live: true },
  { name: "NinjaOne", live: true },
  { name: "HaloPSA", live: false },
];

const FAQ = [
  {
    q: "What will ResolveMeQ not do automatically?",
    a: "Anything outside the action policy for that client. Off means no execution. Supervised means a technician approves first. Broad destructive changes stay with your team.",
  },
  {
    q: "What still needs human approval?",
    a: "That depends on the dial you set per client and action type. Password resets, MFA, unlocks, onboarding, groups and licenses can move from supervised to autonomous when you choose.",
  },
  {
    q: "Where does data live?",
    a: "Tickets, policies and the resolution ledger live in your ResolveMeQ workspace. Directory credentials are stored for connector use. Ask us about region and retention during a pilot.",
  },
  {
    q: "How do I turn autonomy off?",
    a: "Set the client or action dial to Off. Nothing runs for that action until you change it back.",
  },
];

export default function Home() {
  return (
    <main>
      <PageSeo title={DEFAULT_TITLE} description={DEFAULT_DESCRIPTION} path="/" />

      {/* 1. Hero */}
      <section className="overflow-hidden border-b border-line">
        <Container className="grid gap-10 pb-0 pt-8 sm:pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-start lg:gap-8 lg:pb-20 lg:pt-12">
          <div>
            <h1 className="type-display max-w-[9.5em]">An autonomous IT technician for MSPs.</h1>
            <p className="type-lede mt-6 max-w-[28em]">
              It resets passwords and MFA, unlocks accounts, onboards users, and updates groups or licenses where the directory supports it. Identity is verified first.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to="/pilot" onClick={() => trackEvent("cta_pilot", { placement: "hero" })}>
                Run a free replay on your tickets
                <FiArrowRight className="h-4 w-4" aria-hidden />
              </Button>
              <Button to="/how-it-works" variant="secondary">
                See how it works
              </Button>
            </div>
          </div>
          <div>
            <HeroStage />
          </div>
        </Container>
        <div className="h-16 lg:hidden" aria-hidden />
      </section>

      {/* 2. Problem */}
      <section className="border-b border-line py-16 sm:py-24">
        <Container>
          <div className="relative mx-auto max-w-[1280px]">
            <div className="overflow-hidden rounded-2xl">
              <Photo
                name="locked-out"
                alt="Employee at a kitchen table waiting on a phone verification code (illustrative)"
                sizes="(min-width: 1360px) 1280px, 100vw"
                className="aspect-[4/3] w-full object-cover object-[30%_50%] sm:aspect-[16/9]"
              />
            </div>
            <div className="relative -mt-20 ml-auto mr-4 max-w-[30rem] rounded-2xl bg-[#0C0F14] p-6 sm:absolute sm:bottom-8 sm:right-8 sm:mr-0 sm:mt-0 sm:p-8 lg:bottom-12 lg:right-12">
              <h2 className="font-display text-[30px] font-semibold leading-[1.04] tracking-[-0.035em] text-[#F4F5F7] sm:text-[40px] lg:text-[48px]">
                After-hours identity tickets still own the queue.
              </h2>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. How a job runs */}
      <JobSequence />

      {/* 4. Trust */}
      <section className="dark bg-surface-dark text-on-dark">
        <Container className="py-20 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <h2 className="type-section text-[#F4F5F7]">You decide how much it can do.</h2>
              <p className="mt-5 max-w-md text-[19px] leading-[1.45] text-[#AEB6C2]">
                Verify the person. Honor the dial. Prove the fix. Write the ledger.
              </p>
              <Link to="/security" className="link-arrow mt-8 text-cobalt-soft">
                Security and trust
                <FiArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <div className="lg:col-span-7">
              <TrustDial />
            </div>
          </div>
        </Container>
      </section>

      {/* 5. MSP operations */}
      <section className="border-b border-line py-20 sm:py-28">
        <Container>
          <div className="relative">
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
          <div className="mt-12 grid gap-4 lg:mt-14 lg:grid-cols-12">
            <h2 className="type-section lg:col-span-6">Multi-client workspaces for MSP desks.</h2>
            <div className="lg:col-span-5 lg:col-start-8">
              <p className="type-lede">
                Work across client workspaces with PSA sync for ConnectWise Manage, Autotask and NinjaOne, and escalation that carries context when
                policy stops the agent.
              </p>
              <Link to="/for-msps" className="link-arrow mt-6">
                Built for MSP desks
                <FiArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. Integrations */}
      <section className="border-b border-line bg-surface py-16 sm:py-20">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-display text-[28px] font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[34px]">
              Works where your tickets and directories already live.
            </h2>
            <Link to="/integrations" className="link-arrow shrink-0">
              Integrations
              <FiArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <ul className="mt-10 grid grid-cols-2 border-l border-t border-line md:grid-cols-5">
            {INTEGRATIONS.map((i) => (
              <li key={i.name} className="flex min-h-[88px] flex-col justify-between gap-3 border-b border-r border-line p-4 sm:p-5">
                <span className={`text-[16px] font-semibold tracking-[-0.01em] ${i.live ? "text-ink" : "text-muted"}`}>
                  <BrandTitle name={i.name} />
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
                  <span className={`h-1.5 w-1.5 rounded-full ${i.live ? "bg-success" : "border border-muted"}`} aria-hidden />
                  {i.live ? "Live" : "Coming"}
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 7. Replay offer */}
      <section className="border-b border-line py-20 sm:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h2 className="type-section">Run a free replay on your tickets.</h2>
            <p className="type-lede mt-5 max-w-md">
              Send historical tickets. See what it would handle, what needs a human and what policy blocks.
            </p>
            <p className="mt-4 font-mono text-[12px] uppercase tracking-[0.06em] text-muted">No production changes</p>
            <Button
              to="/pilot"
              variant="accent"
              className="mt-8"
              onClick={() => trackEvent("cta_pilot", { placement: "home_replay" })}
            >
              Request your replay
              <FiArrowRight className="h-4 w-4" aria-hidden />
            </Button>
          </div>
          <div className="rounded-2xl bg-[#E6EAF0] p-5 sm:p-10 lg:col-span-6 lg:col-start-7" data-mock>
            <ReplayReport />
          </div>
        </Container>
      </section>

      {/* 8. FAQ */}
      <section id="faq" className="scroll-mt-24 border-b border-line py-20 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-12">
          <h2 className="type-section lg:col-span-4">Questions</h2>
          <div className="divide-y divide-line border-y border-line lg:col-span-8">
            {FAQ.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold text-ink marker:content-none [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span className="text-[22px] font-normal text-muted transition-transform group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* 9. Closing */}
      <section className="bg-surface-dark">
        <Container className="py-20 sm:py-28">
          <h2 className="type-display max-w-[12em] text-[#F4F5F7]">See what your tickets would do.</h2>
          <p className="mt-5 text-[19px] text-[#AEB6C2]">Free replay. Clear report.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button to="/pilot" onClick={() => trackEvent("cta_pilot", { placement: "home_close" })}>
              Run a free replay on your tickets
              <FiArrowRight className="h-4 w-4" aria-hidden />
            </Button>
            <Button to="/how-it-works" variant="onDark">
              See how it works
            </Button>
          </div>
        </Container>
      </section>
    </main>
  );
}
