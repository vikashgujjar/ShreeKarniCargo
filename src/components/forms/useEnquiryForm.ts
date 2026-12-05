"use client";

import { useCallback, useRef, useState, type FormEvent } from "react";
import { validateAll, validateField, type Errors, type FieldRule } from "@/lib/validation";

type Status = "idle" | "submitting" | "success" | "error";

/**
 * Small form state hook: validates on blur (and live once a field has an
 * error), validates everything on submit, focuses the first invalid field,
 * then POSTs JSON to /api/enquiry.
 */
export function useEnquiryForm<T extends string>(kind: "quote" | "contact" | "quick", rules: Record<T, FieldRule>, initial: Record<T, string>) {
  const [values, setValues] = useState<Record<T, string>>(initial);
  const [errors, setErrors] = useState<Errors<T>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const setValue = useCallback(
    (key: T, value: string) => {
      setValues((v) => ({ ...v, [key]: value }));
      setErrors((e) => (e[key] ? { ...e, [key]: validateField(value, rules[key]) } : e));
    },
    [rules],
  );

  const onBlur = useCallback(
    (key: T) => setErrors((e) => ({ ...e, [key]: validateField(values[key], rules[key]) })),
    [rules, values],
  );

  /** Spread onto a field: value, onChange, onBlur, error, name. */
  const field = (key: T) => ({
    name: key,
    value: values[key],
    error: errors[key],
    required: rules[key].required,
    onChange: (e: { target: { value: string } }) => setValue(key, e.target.value),
    onBlur: () => onBlur(key),
  });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validateAll(values, rules);
    setErrors(found);
    const firstInvalid = (Object.keys(rules) as T[]).find((k) => found[k]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setStatus("submitting");
    setServerMessage("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, ...values, company_website: honeypot }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: Errors<T> };
      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        throw new Error(data.message ?? "Something went wrong.");
      }
      setStatus("success");
      setValues(initial);
    } catch (err) {
      setStatus("error");
      setServerMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const reset = () => {
    setStatus("idle");
    setErrors({});
  };

  return { formRef, values, errors, status, serverMessage, field, onSubmit, reset, honeypot, setHoneypot };
}
