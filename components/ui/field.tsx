import * as React from "react";

import { cn } from "@/lib/utils";

export const fieldClassName =
  "w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-stone-500 transition hover:border-amber-400/30 focus:border-amber-400/60";

interface FieldShellProps {
  label: string;
  htmlFor: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}

function FieldShell({
  label,
  htmlFor,
  hint,
  required,
  children
}: FieldShellProps): React.JSX.Element {
  return (
    <div className="space-y-2">
      <label htmlFor={htmlFor} className="block text-sm font-medium text-stone-100">
        {label}
        {required ? <span className="ml-1 text-amber-300">*</span> : null}
      </label>
      {children}
      {hint ? <p className="text-xs text-stone-400">{hint}</p> : null}
    </div>
  );
}

export interface InputFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: string;
  hint?: string;
}

export function InputField({
  id,
  label,
  hint,
  className,
  required,
  ...props
}: InputFieldProps): React.JSX.Element {
  return (
    <FieldShell label={label} htmlFor={id ?? label} hint={hint} required={required}>
      <input
        id={id ?? label}
        className={cn(fieldClassName, className)}
        required={required}
        {...props}
      />
    </FieldShell>
  );
}

export interface SelectFieldProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  hint?: string;
}

export function SelectField({
  id,
  label,
  hint,
  className,
  required,
  children,
  ...props
}: SelectFieldProps): React.JSX.Element {
  return (
    <FieldShell label={label} htmlFor={id ?? label} hint={hint} required={required}>
      <select
        id={id ?? label}
        className={cn(fieldClassName, "appearance-none", className)}
        required={required}
        {...props}
      >
        {children}
      </select>
    </FieldShell>
  );
}

export interface TextareaFieldProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  hint?: string;
}

export function TextareaField({
  id,
  label,
  hint,
  className,
  required,
  ...props
}: TextareaFieldProps): React.JSX.Element {
  return (
    <FieldShell label={label} htmlFor={id ?? label} hint={hint} required={required}>
      <textarea
        id={id ?? label}
        className={cn(fieldClassName, "min-h-[180px] resize-y", className)}
        required={required}
        {...props}
      />
    </FieldShell>
  );
}

