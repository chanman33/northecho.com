import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Headline } from "@/components/ui/Headline";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CapacityForm } from "@/components/ui/CapacityForm";
import { FleetCarousel } from "@/components/ui/FleetCarousel";

function SectionRule() {
  return <div aria-hidden="true" className="mb-4 h-0.5 w-10 bg-harbor" />;
}

function Section({
  id,
  index,
  eyebrow,
  children,
}: {
  id?: string;
  index?: string;
  eyebrow?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-[72px] border-t border-rule">
      <div className="mx-auto max-w-container px-6 py-16 md:py-24">
        {eyebrow && (
          <div className="mb-8">
            <SectionRule />
            <SectionLabel index={index}>{eyebrow}</SectionLabel>
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export function CapacityView() {
  return (
    <>
      <section>
        <div className="mx-auto max-w-container px-6 py-24 md:py-32">
          <SectionRule />
          <Eyebrow>Dedicated compute</Eyebrow>
          <div className="mt-6 max-w-prose">
            <Headline
              pre={
                <>
                  Compute operations,{" "}
                  <br className="sm:hidden" />
                  simplified.
                  <br />
                </>
              }
            />
          </div>
          <p className="mt-8 max-w-prose text-lg leading-[1.55] md:text-xl">
            We deploy the cluster behind production workloads.
            <br />
            <br />
            Bare metal access for inference and training.
          </p>
          <div className="mt-12">
            <Button href="#capacity">Reserve capacity</Button>
          </div>
        </div>
      </section>

      <Section id="hardware" index="01" eyebrow="NVIDIA fleets">
        <div className="max-w-prose">
          <h2>Bare-metal NVIDIA fleets.</h2>
          <p className="mt-6">
            Dedicated nodes and racks under long-term contract, with full-stack control and no
            shared tenancy.
          </p>
        </div>
        <FleetCarousel />
      </Section>

      <Section id="deployments" index="02" eyebrow="Deployments">
        <div className="max-w-prose">
          <h2>Scoped to your workload.</h2>
          <p className="mt-6">
            Each deployment is sized to one customer, then procured, installed and operated by us.
            You run the model and software.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Card eyebrow="01" title="Scope">
            We size the cluster to your workload, term and location.
          </Card>
          <Card eyebrow="02" title="Procure">
            We source the hardware, colocation and power, and finance it. You pay over the term.
          </Card>
          <Card eyebrow="03" title="Install">
            We rack, network and hand over a dedicated cluster. Your workload is the only tenant.
          </Card>
          <Card eyebrow="04" title="Operate">
            We run power, hardware and uptime. You run the software and model.
          </Card>
        </div>
        <p className="mt-8 max-w-prose">
          We handle infrastructure, from procurement to uptime.
          <br className="hidden sm:inline" /> Your team keeps the stack: orchestration, runtimes and
          models.
        </p>
      </Section>

      <section id="capacity" className="scroll-mt-[72px] border-t border-rule">
        <div className="mx-auto max-w-container px-6 py-16 md:py-24">
          <div className="rounded border-l-4 border-harbor bg-stone px-6 py-12 md:px-12">
            <SectionRule />
            <Eyebrow>Capacity</Eyebrow>
            <h2 className="mt-6 max-w-prose">Reserve capacity.</h2>
            <p className="mt-6 max-w-prose">Tell us what you need.</p>
            <CapacityForm />
          </div>
        </div>
      </section>
    </>
  );
}
