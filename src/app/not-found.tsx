import { ArrowLeft, Truck } from "lucide-react";
import { ButtonLink, Container } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-surface">
      <div aria-hidden className="bg-grid absolute inset-0" />
      <Container className="relative flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
        <span className="grid size-20 place-items-center rounded-2xl bg-navy text-orange shadow-lift">
          <Truck aria-hidden className="size-10" />
        </span>
        <p className="mt-8 font-display text-sm font-bold uppercase tracking-[0.2em] text-orange-600">Error 404</p>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-navy sm:text-5xl">This route doesn&apos;t exist</h1>
        <p className="mt-4 max-w-md text-lg text-muted">
          Looks like this shipment took a wrong turn. The page you&apos;re looking for may have moved or no longer exists.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" size="lg">
            <ArrowLeft aria-hidden className="size-4" /> Back to Home
          </ButtonLink>
          <ButtonLink href="/contact" size="lg" variant="outline">
            Contact Us
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
