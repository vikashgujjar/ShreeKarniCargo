"use client";

import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, ArrowRight, Check, CheckCircle2, Loader2, Phone, Truck, User } from "lucide-react";
import { useId } from "react";
import { Honeypot } from "@/components/forms/fields";
import { useEnquiryForm } from "@/components/forms/useEnquiryForm";
import { buttonClasses } from "@/components/ui/primitives";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import { quickQuoteRules, type QuickQuoteField } from "@/lib/validation";

const initial: Record<QuickQuoteField, string> = { pickup: "", delivery: "", cargoType: "", name: "", phone: "" };

const cargoChips = [
  { label: "General", value: "General / Commercial goods" },
  { label: "FMCG / Retail", value: "FMCG / Retail stock" },
  { label: "Industrial", value: "Industrial materials" },
  { label: "Machinery", value: "Machinery / Equipment" },
  { label: "Other", value: "Other" },
];

function FieldError({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
      <AlertCircle aria-hidden className="size-3.5 shrink-0" />
      {msg}
    </p>
  );
}

/**
 * Boarding-pass styled quick quote form used in the homepage hero.
 * Posts to /api/enquiry with kind "quick".
 */
export function FreightTicket() {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const { formRef, values, errors, status, serverMessage, field, onSubmit, reset, honeypot, setHoneypot } = useEnquiryForm(
    "quick",
    quickQuoteRules,
    initial,
  );

  /** Native-input props for a field (drops the `error` prop meant for wrappers). */
  const input = (k: QuickQuoteField) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { error, ...rest } = field(k);
    return rest;
  };

  const routeInput =
    "w-full border-0 border-b-2 bg-transparent px-0 pb-1.5 pt-0.5 font-display text-lg font-extrabold text-navy placeholder:font-bold placeholder:text-navy/25 focus:outline-none focus:ring-0 transition-colors";

  return (
    <div className="relative">
      {/* Glow behind the ticket */}
      <div aria-hidden className="absolute -inset-6 -z-10 rounded-[2rem] bg-orange/25 blur-3xl" />

      <div className="relative overflow-hidden rounded-[1.5rem] bg-white shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)]">
        {/* Ticket header */}
        <div className="flex items-center justify-between gap-4 bg-surface px-6 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-orange text-white">
              <Truck aria-hidden className="size-5" />
            </span>
            <div>
              <p className="font-display text-[1.05rem] font-extrabold leading-tight text-navy">Get a Free Quote</p>
              <p className="text-xs text-muted">Freight ticket · No commitment</p>
            </div>
          </div>
          <span className="hidden rounded-full border border-dashed border-navy/25 px-3 py-1 font-display text-[0.65rem] font-bold uppercase tracking-[0.16em] text-navy/60 sm:block">
            SKC · Quote
          </span>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {status === "success" ? (
            <motion.div
              key="ok"
              role="status"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="relative flex flex-col items-center px-7 py-12 text-center"
            >
              <motion.span
                initial={{ rotate: -14, scale: 1.4, opacity: 0 }}
                animate={{ rotate: -8, scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 16 }}
                className="grid size-24 place-items-center rounded-full border-4 border-double border-orange text-orange"
              >
                <CheckCircle2 className="size-10" />
              </motion.span>
              <p className="mt-6 font-display text-2xl font-extrabold text-navy">Request received!</p>
              <p className="mt-2 max-w-xs text-sm text-muted">
                Our team will call you back shortly with a quote. Urgent? Call{" "}
                <a href={siteConfig.contact.phoneHref} className="font-semibold text-navy">
                  {siteConfig.contact.phoneDisplay}
                </a>
              </p>
              <button type="button" onClick={reset} className={buttonClasses("outline", "md", "mt-7")}>
                New request
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              ref={formRef}
              noValidate
              onSubmit={onSubmit}
              aria-label="Quick transport quote"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative"
            >
              <Honeypot value={honeypot} onChange={setHoneypot} />

              {/* Route: FROM —— truck —— TO */}
              <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-3 px-6 pb-6 pt-6 sm:px-7">
                <div className="min-w-0">
                  <label htmlFor={id("pickup")} className="font-display text-[0.65rem] font-bold uppercase tracking-[0.18em] text-muted">
                    From
                  </label>
                  <input
                    id={id("pickup")}
                    placeholder="Pickup city"
                    autoComplete="address-level2"
                    aria-invalid={!!errors.pickup}
                    aria-describedby={errors.pickup ? id("pickup-e") : undefined}
                    className={cn(routeInput, errors.pickup ? "border-red-400" : "border-line focus:border-orange")}
                    {...input("pickup")}
                  />
                </div>
                <div aria-hidden className="relative mb-2 flex w-14 items-center justify-center sm:w-20">
                  <span className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-orange/50" />
                  <span className="relative grid size-9 place-items-center rounded-full bg-navy text-orange ring-4 ring-white">
                    <Truck className="size-4" />
                  </span>
                </div>
                <div className="min-w-0 text-right">
                  <label htmlFor={id("delivery")} className="font-display text-[0.65rem] font-bold uppercase tracking-[0.18em] text-muted">
                    To
                  </label>
                  <input
                    id={id("delivery")}
                    placeholder="Delivery city"
                    autoComplete="off"
                    aria-invalid={!!errors.delivery}
                    aria-describedby={errors.delivery ? id("delivery-e") : undefined}
                    className={cn(routeInput, "text-right", errors.delivery ? "border-red-400" : "border-line focus:border-orange")}
                    {...input("delivery")}
                  />
                </div>
                <div className="col-span-3 -mt-1 grid grid-cols-2 gap-3">
                  <FieldError id={id("pickup-e")} msg={errors.pickup} />
                  <div className="col-start-2 flex justify-end">
                    <FieldError id={id("delivery-e")} msg={errors.delivery} />
                  </div>
                </div>
              </div>

              {/* Perforated tear line with side notches */}
              <div aria-hidden className="relative">
                <span className="absolute -left-3 top-1/2 size-6 -translate-y-1/2 rounded-full bg-navy-900" />
                <span className="absolute -right-3 top-1/2 size-6 -translate-y-1/2 rounded-full bg-navy-900" />
                <div className="mx-5 border-t-2 border-dashed border-line" />
              </div>

              <div className="space-y-5 px-6 pb-6 pt-6 sm:px-7">
                {/* Cargo chips */}
                <fieldset>
                  <legend className="font-display text-[0.65rem] font-bold uppercase tracking-[0.18em] text-muted">
                    Cargo type <span className="text-orange">*</span>
                  </legend>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {cargoChips.map((c) => {
                      const checked = values.cargoType === c.value;
                      return (
                        <label
                          key={c.value}
                          className={cn(
                            "cursor-pointer rounded-full border px-3.5 py-1.5 text-[0.8rem] font-semibold transition-all has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-orange",
                            checked
                              ? "border-navy bg-navy text-white"
                              : errors.cargoType
                                ? "border-red-300 text-navy hover:border-navy/40"
                                : "border-line text-navy hover:border-navy/40",
                          )}
                        >
                          <input
                            type="radio"
                            name="cargoType"
                            value={c.value}
                            checked={checked}
                            onChange={(e) => field("cargoType").onChange(e)}
                            className="sr-only"
                          />
                          {checked && <Check aria-hidden className="-ml-0.5 mr-1 inline size-3.5" strokeWidth={3} />}
                          {c.label}
                        </label>
                      );
                    })}
                  </div>
                  <FieldError id={id("cargo-e")} msg={errors.cargoType} />
                </fieldset>

                <div className="grid gap-3 sm:grid-cols-2">
                  {(
                    [
                      { key: "name", label: "Your name", icon: User, type: "text", auto: "name", ph: "Full name" },
                      { key: "phone", label: "Phone number", icon: Phone, type: "tel", auto: "tel", ph: "+91 98765 43210" },
                    ] as const
                  ).map(({ key, label, icon: Icon, type, auto, ph }) => (
                    <div key={key}>
                      <label htmlFor={id(key)} className="sr-only">
                        {label}
                      </label>
                      <div className="relative">
                        <Icon aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
                        <input
                          id={id(key)}
                          type={type}
                          autoComplete={auto}
                          inputMode={key === "phone" ? "tel" : undefined}
                          placeholder={ph}
                          aria-invalid={!!errors[key]}
                          aria-describedby={errors[key] ? id(`${key}-e`) : undefined}
                          className={cn(
                            "h-12 w-full rounded-xl border bg-surface pl-10 pr-3 text-[0.93rem] text-ink placeholder:text-muted/70 transition focus:bg-white focus:outline-none focus:ring-4",
                            errors[key] ? "border-red-400 focus:ring-red-500/10" : "border-transparent focus:border-navy focus:ring-navy/10",
                          )}
                          {...input(key)}
                        />
                      </div>
                      <FieldError id={id(`${key}-e`)} msg={errors[key]} />
                    </div>
                  ))}
                </div>

                {status === "error" && (
                  <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
                    {serverMessage} Please try again.
                  </p>
                )}

                <button type="submit" disabled={status === "submitting"} className={buttonClasses("primary", "lg", "w-full")}>
                  {status === "submitting" ? (
                    <>
                      <Loader2 aria-hidden className="size-4 animate-spin" /> Sending…
                    </>
                  ) : (
                    <>
                      Get My Free Quote
                      <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </button>

                <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-[0.72rem] font-medium text-muted">
                  {["No spam", "Free estimate", "Quick callback"].map((t) => (
                    <li key={t} className="flex items-center gap-1">
                      <Check aria-hidden className="size-3 text-orange" strokeWidth={3} />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
