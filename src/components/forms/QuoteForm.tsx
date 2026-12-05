"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CheckCircle2, Loader2, Lock, MapPin, Navigation, Phone, User, Mail } from "lucide-react";
import { useId } from "react";
import { Honeypot, SelectField, TextAreaField, TextField } from "@/components/forms/fields";
import { useEnquiryForm } from "@/components/forms/useEnquiryForm";
import { buttonClasses } from "@/components/ui/primitives";
import { siteConfig } from "@/lib/site";
import { cargoTypes, quoteRules, vehicleOptions, type QuoteField } from "@/lib/validation";

const initial: Record<QuoteField, string> = {
  name: "",
  phone: "",
  email: "",
  pickup: "",
  delivery: "",
  cargoType: "",
  weight: "",
  vehicle: "",
  details: "",
};

export function QuoteForm() {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const { formRef, status, serverMessage, field, onSubmit, reset, honeypot, setHoneypot } = useEnquiryForm(
    "quote",
    quoteRules,
    initial,
  );

  return (
    <div className="relative overflow-hidden rounded-[1.25rem] border border-line bg-white shadow-lift">
      <div className="flex items-center justify-between gap-4 bg-navy px-6 py-5 text-white sm:px-8">
        <div>
          <h2 className="font-display text-xl font-extrabold text-white">Request a Free Quote</h2>
          <p className="mt-1 text-sm text-white/65">Share a few details — we&apos;ll get back to you with a tailored quotation.</p>
        </div>
        <span className="hidden items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/80 sm:flex">
          <Lock aria-hidden className="size-3.5 text-orange" /> Your details stay private
        </span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center px-6 py-16 text-center sm:px-12"
            role="status"
          >
            <span className="grid size-16 place-items-center rounded-full bg-mint text-navy">
              <CheckCircle2 className="size-8" />
            </span>
            <h3 className="mt-6 font-display text-2xl font-extrabold text-navy">Thank you — request received!</h3>
            <p className="mt-3 max-w-md text-muted">
              Our team will review your requirements and contact you shortly. For urgent shipments, call us on{" "}
              <a className="font-semibold text-navy underline-offset-4 hover:underline" href={siteConfig.contact.phoneHref}>
                {siteConfig.contact.phoneDisplay}
              </a>
              .
            </p>
            <button type="button" onClick={reset} className={buttonClasses("outline", "md", "mt-8")}>
              Submit another request
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            onSubmit={onSubmit}
            noValidate
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative grid gap-8 p-6 sm:p-8"
            aria-label="Transport quotation request"
          >
            <Honeypot value={honeypot} onChange={setHoneypot} />

            <fieldset className="grid min-w-0 gap-x-5 gap-y-6 sm:grid-cols-2">
              <legend className="mb-6 flex items-center gap-3 font-display text-xs font-bold uppercase tracking-[0.16em] text-orange-600">
                <span className="grid size-6 place-items-center rounded-full bg-orange text-[0.7rem] text-white">1</span>
                Your details
              </legend>
              <TextField id={id("name")} label="Customer Name" autoComplete="name" placeholder="Full name" icon={<User />} {...field("name")} />
              <TextField
                id={id("phone")}
                label="Phone Number"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+91 98765 43210"
                icon={<Phone />}
                {...field("phone")}
              />
              <TextField
                id={id("email")}
                label="Email"
                type="email"
                autoComplete="email"
                placeholder="name@company.com"
                icon={<Mail />}
                className="sm:col-span-2"
                {...field("email")}
              />
            </fieldset>

            <div aria-hidden className="h-px bg-line" />
            <fieldset className="grid min-w-0 gap-x-5 gap-y-6 sm:grid-cols-2">
              <legend className="mb-6 flex items-center gap-3 font-display text-xs font-bold uppercase tracking-[0.16em] text-orange-600">
                <span className="grid size-6 place-items-center rounded-full bg-orange text-[0.7rem] text-white">2</span>
                Shipment details
              </legend>
              <TextField id={id("pickup")} label="Pickup Location" placeholder="City / area" icon={<MapPin />} {...field("pickup")} />
              <TextField id={id("delivery")} label="Delivery Location" placeholder="City / area" icon={<Navigation />} {...field("delivery")} />
              <SelectField id={id("cargoType")} label="Cargo Type" options={cargoTypes} placeholder="Select cargo type" {...field("cargoType")} />
              <TextField
                id={id("weight")}
                label="Approximate Weight"
                placeholder="e.g. 5 tonnes or 800 kg"
                hint="An estimate is fine."
                {...field("weight")}
              />
              <SelectField
                id={id("vehicle")}
                label="Vehicle Requirement"
                options={vehicleOptions}
                placeholder="Select vehicle"
                className="sm:col-span-2"
                {...field("vehicle")}
              />
              <TextAreaField
                id={id("details")}
                label="Additional Details"
                placeholder="Preferred pickup date, dimensions, number of packages, special handling…"
                className="sm:col-span-2"
                {...field("details")}
              />
            </fieldset>

            {status === "error" && (
              <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
                {serverMessage} Please try again, or call us on {siteConfig.contact.phoneDisplay}.
              </p>
            )}

            <div className="flex flex-col-reverse items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-muted">
                Fields marked <span className="text-orange">*</span> are required. No obligation.
              </p>
              <button type="submit" disabled={status === "submitting"} className={buttonClasses("primary", "lg", "w-full sm:w-auto")}>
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
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
