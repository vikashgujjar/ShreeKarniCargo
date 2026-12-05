import { MapPin } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { siteConfig } from "@/lib/site";

export function Coverage() {
  return (
    <section className="relative overflow-hidden bg-surface py-20 sm:py-24 lg:py-28">
      <div aria-hidden className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <Container className="relative">
        <SectionHeading
          align="center"
          eyebrow="Our Network"
          title={
            <>
              Our Services <span className="text-orange">Across India.</span>
            </>
          }
          description="Moving cargo between India's key commercial hubs. Wherever your goods need to go, talk to us about your route."
        />

        <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.coverage.map((r) => (
            <StaggerItem key={r.region} className="h-full">
              <div className="group relative h-full overflow-hidden rounded-[1.25rem] border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <span aria-hidden className="absolute inset-x-0 top-0 h-1" style={{ background: r.accent }} />
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-extrabold text-navy">{r.region}</h3>
                  <span className="grid size-9 place-items-center rounded-lg text-white" style={{ background: r.accent }}>
                    <MapPin aria-hidden className="size-4" />
                  </span>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {r.cities.map((c) => (
                    <li
                      key={c}
                      className="rounded-full border border-line bg-surface px-3 py-1 text-[0.8rem] font-medium text-navy transition-colors hover:border-orange hover:bg-orange-50 hover:text-orange-600"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <p className="mt-10 text-center text-muted">
          Don&apos;t see your city?{" "}
          <a href={siteConfig.contact.phoneHref} className="font-semibold text-orange-600 underline-offset-4 hover:underline">
            Call us
          </a>{" "}
          — share your route and we&apos;ll confirm availability.
        </p>
        {siteConfig.coverageIsPlaceholder && (
          <p className="mt-2 text-center text-xs text-muted/70">City list is a placeholder — to be updated with confirmed routes.</p>
        )}
      </Container>
    </section>
  );
}
