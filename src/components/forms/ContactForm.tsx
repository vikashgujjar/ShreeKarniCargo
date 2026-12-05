"use client";

import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Loader2, Mail, Phone, Send, User } from "lucide-react";
import { useId } from "react";
import { Honeypot, SelectField, TextAreaField, TextField } from "@/components/forms/fields";
import { useEnquiryForm } from "@/components/forms/useEnquiryForm";
import { buttonClasses } from "@/components/ui/primitives";
import { contactRules, type ContactField } from "@/lib/validation";

const subjects = ["Transport quotation", "Service enquiry", "Existing shipment", "Partnership", "Other"];
const initial: Record<ContactField, string> = { name: "", phone: "", email: "", subject: "", message: "" };

export function ContactForm() {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const { formRef, status, serverMessage, field, onSubmit, reset, honeypot, setHoneypot } = useEnquiryForm(
    "contact",
    contactRules,
    initial,
  );

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === "success" ? (
        <motion.div
          key="ok"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          role="status"
          className="flex flex-col items-center py-14 text-center"
        >
          <span className="grid size-16 place-items-center rounded-full bg-mint text-navy">
            <CheckCircle2 className="size-8" />
          </span>
          <h3 className="mt-6 font-display text-2xl font-extrabold text-navy">Message sent</h3>
          <p className="mt-3 max-w-sm text-muted">Thanks for reaching out. Our team will get back to you as soon as possible.</p>
          <button type="button" onClick={reset} className={buttonClasses("outline", "md", "mt-8")}>
            Send another message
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
          className="relative grid gap-5 sm:grid-cols-2"
          aria-label="Contact form"
        >
          <Honeypot value={honeypot} onChange={setHoneypot} />
          <TextField id={id("name")} label="Your Name" autoComplete="name" placeholder="Full name" icon={<User />} {...field("name")} />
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
            {...field("email")}
          />
          <SelectField id={id("subject")} label="Subject" options={subjects} placeholder="What's this about?" {...field("subject")} />
          <TextAreaField
            id={id("message")}
            label="Message"
            placeholder="How can we help?"
            className="sm:col-span-2"
            rows={5}
            {...field("message")}
          />
          {status === "error" && (
            <p role="alert" className="col-span-full rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
              {serverMessage} Please try again.
            </p>
          )}
          <div className="col-span-full">
            <button type="submit" disabled={status === "submitting"} className={buttonClasses("primary", "lg", "w-full sm:w-auto")}>
              {status === "submitting" ? (
                <>
                  <Loader2 aria-hidden className="size-4 animate-spin" /> Sending…
                </>
              ) : (
                <>
                  Send Message <Send aria-hidden className="size-4" />
                </>
              )}
            </button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
