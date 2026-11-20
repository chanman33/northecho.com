import { Eyebrow } from "@/components/ui/Eyebrow";
import { Headline } from "@/components/ui/Headline";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";

const CAPITAL_EMAIL = "invest@northecho.com";

const offers = [
  {
    id: "invest",
    index: "01",
    title: "Invest",
    claim: "Equity alongside the operator.",
    copy: "We invest beside teams already running production fleets. We underwrite the GPUs, the power, and the customer book, then hold the position with you.",
    who: "Operators with a fleet in service and the next deployment in view.",
  },
  {
    id: "lend",
    index: "02",
    title: "Lend",
    claim: "Credit secured by deployed hardware.",
    copy: "Asset-backed financing against GPUs in service and contracted offtake. We size advance rates and tenor to the useful life of the hardware and the length of the customer contract.",
    who: "Operators with hardware deployed and revenue under contract.",
  },
  {
    id: "advise",
    index: "03",
    title: "Advise",
    claim: "A financeable structure for the next cluster.",
    copy: "We design the capital stack for your next build: the equity, the debt facility, and the offtake terms that make it bankable.",
    who: "Operators planning the cluster after this one.",
  },
] as const;

export function CapitalView() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(55rem_30rem_at_88%_-15%,rgba(108,171,224,0.14),transparent_62%)]" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
          <Eyebrow>Capital for neoclouds</Eyebrow>
          <div className="mt-7 max-w-3xl">
            <Headline pre="Capital for GPU fleets." />
          </div>
          <p className="mt-8 max-w-measure text-base leading-relaxed text-ink-soft">
            North Echo provides equity, credit, and capital structure to neocloud
            operators. We underwrite the hardware, the power, and the customer
            contracts. You keep the fleet and the customer relationships.
          </p>
          <div className="mt-10">
            <CopyEmailButton email={CAPITAL_EMAIL}>Start a conversation</CopyEmailButton>
          </div>
          <p className="mt-8 max-w-measure text-base leading-relaxed text-ink-soft">
            We underwrite three things: secured power, ready data center capacity,
            and contracted revenue.
          </p>
        </div>
      </section>

      <section id="ways" className="border-t border-canvas-border">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <h2 className="max-w-3xl text-3xl font-bold tracking-[-0.02em] text-ink">
            Three ways to work with us.
          </h2>
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {offers.map((offer) => (
              <article
                key={offer.id}
                id={offer.id}
                className="flex scroll-mt-24 flex-col rounded-card border border-canvas-border bg-canvas-panel p-6 md:p-7"
              >
                <div className="label">
                  <span>{offer.index}</span>
                  <span aria-hidden="true" className="px-2 text-accent/50">
                    ·
                  </span>
                  <span>{offer.title}</span>
                </div>
                <h3 className="mt-4 text-xl font-bold tracking-[-0.02em] text-ink">
                  {offer.claim}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">{offer.copy}</p>
                <p className="mt-auto pt-6 text-sm leading-relaxed text-ink-soft">
                  <span className="font-semibold text-ink">Built for: </span>
                  {offer.who}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="capital-next" className="scroll-mt-24 border-t border-canvas-border">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="rounded-band border border-canvas-border bg-canvas-panel px-6 py-12 text-center md:px-12 md:py-14">
            <Eyebrow>Next step</Eyebrow>
            <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-bold tracking-[-0.02em] text-ink md:text-4xl">
              Start with the fleet you already run.
            </h2>
            <p className="mx-auto mt-5 max-w-measure text-base leading-relaxed text-ink-soft">
              Tell us what&apos;s deployed and what&apos;s next. We&apos;ll come back with the
              right mix of equity, credit, or structure.
            </p>
            <div className="mt-10 flex justify-center">
              <CopyEmailButton email={CAPITAL_EMAIL}>Start a conversation</CopyEmailButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
