"use client";

import { AlertCircle, ChevronDown } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

const control =
  "w-full rounded-[var(--radius-control)] border bg-white px-4 text-[0.95rem] text-ink placeholder:text-muted/70 transition-[border-color,box-shadow] duration-200 focus:outline-none focus:ring-4";
const ok = "border-line hover:border-navy/30 focus:border-navy focus:ring-navy/10";
const bad = "border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-red-500/10";

type BaseProps = {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
  icon?: ReactNode;
};

function Shell({ id, label, error, hint, required, className, children }: BaseProps & { children: ReactNode }) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-sm font-semibold text-navy">
        {label}
        {required ? (
          <span className="ml-0.5 text-orange" aria-hidden>
            *
          </span>
        ) : (
          <span className="ml-1.5 text-xs font-normal text-muted">(optional)</span>
        )}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="flex items-start gap-1.5 text-sm text-red-600">
          <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" />
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-xs text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

const describedBy = (id: string, error?: string, hint?: string) =>
  error ? `${id}-error` : hint ? `${id}-hint` : undefined;

export function TextField({
  id,
  label,
  error,
  hint,
  required,
  className,
  icon,
  ...props
}: BaseProps & Omit<ComponentProps<"input">, "id" | "className">) {
  return (
    <Shell {...{ id, label, error, hint, required, className }}>
      <div className="relative">
        {icon && (
          <span aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted [&>svg]:size-4">
            {icon}
          </span>
        )}
        <input
          id={id}
          aria-invalid={!!error}
          aria-required={required}
          aria-describedby={describedBy(id, error, hint)}
          className={cn(control, "h-12", icon && "pl-11", error ? bad : ok)}
          {...props}
        />
      </div>
    </Shell>
  );
}

export function SelectField({
  id,
  label,
  error,
  hint,
  required,
  className,
  options,
  placeholder = "Select an option",
  ...props
}: BaseProps & { options: string[]; placeholder?: string } & Omit<ComponentProps<"select">, "id" | "className">) {
  return (
    <Shell {...{ id, label, error, hint, required, className }}>
      <div className="relative">
        <select
          id={id}
          aria-invalid={!!error}
          aria-required={required}
          aria-describedby={describedBy(id, error, hint)}
          className={cn(control, "h-12 appearance-none pr-10", error ? bad : ok, !props.value && "text-muted/80")}
          {...props}
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o} value={o} className="text-ink">
              {o}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
      </div>
    </Shell>
  );
}

export function TextAreaField({
  id,
  label,
  error,
  hint,
  required,
  className,
  ...props
}: BaseProps & Omit<ComponentProps<"textarea">, "id" | "className">) {
  return (
    <Shell {...{ id, label, error, hint, required, className }}>
      <textarea
        id={id}
        rows={4}
        aria-invalid={!!error}
        aria-required={required}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(control, "min-h-32 resize-y py-3", error ? bad : ok)}
        {...props}
      />
    </Shell>
  );
}

/** Hidden honeypot field to deter basic spam bots. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Leave this field empty
        <input tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} name="company_website" />
      </label>
    </div>
  );
}
