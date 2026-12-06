import { Eyebrow } from "@/components/ui/Eyebrow";
import { Headline } from "@/components/ui/Headline";
import { Button } from "@/components/ui/Button";

const EMAIL = "invest@northecho.com";
const MAILTO = `mailto:${EMAIL}`;

const areas = [
  {
    title: "Equity and co-investment",
    copy: "We invest alongside partners in the computer hardware and infrastructure that powers AI.",
  },
  {
    title: "Private credit",
    copy: "We arrange loans backed by that hardware and the rental income it earns.",
  },
  {
    title: "Advisory",
    copy: "We help investors and companies that buy or sell computing power with pricing, sourcing and financing.",
  },
] as const;

function Rule() {
  return <div aria-hidden="true" className="mb-4 h-0.5 w-10 bg-harbor" />;
}

export function CapitalView() {
  return (
    <>
      <section>
        <div className="mx-auto max-w-container px-6 py-24 md:py-32">
          <Rule />
          <Eyebrow>Investment firm</Eyebrow>
          <div className="mt-6 max-w-prose">
            <Headline pre="Financing for the compute infrastructure behind AI." />
          </div>
          <p className="mt-8 max-w-prose text-lg leading-[1.55] md:text-xl">
            North Echo is an investment firm focused on the compute infrastructure behind AI. We
            work across three areas.
          </p>
          <div className="mt-12">
            <Button href={MAILTO}>Start a conversation</Button>
          </div>
        </div>
      </section>

      <section id="financing" className="scroll-mt-[72px] border-t border-rule">
        <div className="mx-auto max-w-container px-6 py-16 md:py-24">
          <Rule />
          <Eyebrow>Three areas</Eyebrow>
          <h2 className="mt-6 max-w-prose">Equity, credit, and advisory.</h2>
          <div className="mt-12 max-w-prose border-t border-rule">
            {areas.map((area) => (
              <div key={area.title} className="border-b border-rule py-8">
                <h3>{area.title}</h3>
                <p className="mt-4">{area.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="research" className="scroll-mt-[72px] border-t border-rule">
        <div className="mx-auto max-w-container px-6 py-16 md:py-24">
          <div className="max-w-prose rounded border-l-4 border-harbor bg-stone px-6 py-12">
            <Rule />
            <Eyebrow>Monthly research</Eyebrow>
            <h2 className="mt-6">State of Compute</h2>
            <p className="mt-6">A monthly report on compute infrastructure and how it is financed.</p>
            <div className="mt-12">
              <Button href={`${MAILTO}?subject=State%20of%20Compute`}>Request the report</Button>
            </div>
          </div>
        </div>
      </section>

      <section id="next" className="scroll-mt-[72px] border-t border-rule">
        <div className="mx-auto max-w-container px-6 py-16 md:py-24">
          <Rule />
          <Eyebrow>Next step</Eyebrow>
          <h2 className="mt-6 max-w-prose">Tell us which area you want to discuss.</h2>
          <p className="mt-6 max-w-prose">Equity, private credit, or advisory.</p>
          <div className="mt-12 flex flex-wrap items-center gap-6">
            <Button href={MAILTO}>Start a conversation</Button>
            <a href={MAILTO} className="underline">
              {EMAIL}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
