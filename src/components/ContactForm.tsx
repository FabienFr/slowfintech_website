"use client";

import { useActionState } from "react";
import { submitContact } from "@/app/actions";
import { idleState } from "@/lib/form-state";
import { roles, subjects, timings } from "@/lib/site";

const fieldClass =
  "mt-2 w-full rounded-xl border border-line bg-[var(--glass-soft)] px-4 py-3 text-[16px] normal-case tracking-normal text-ink outline-none transition-[border-color,box-shadow] duration-300 focus:border-accent focus:ring-4 focus:ring-accent-soft";

export function ContactForm({ defaultMessage = "", defaultSubject = "" }: { defaultMessage?: string; defaultSubject?: string }) {
  const [state, action, pending] = useActionState(submitContact, idleState);

  if (state.status === "success") {
    return (
      <div className="py-10" role="status">
        <h2 className="display text-5xl text-ink">Message bien reçu.</h2>
        <p className="mt-3 text-muted leading-relaxed">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-8" noValidate>
      <p className="text-sm text-muted">
        <span className="text-red-600 dark:text-red-400">*</span> Champ obligatoire
      </p>
      <Select
        label="Votre demande concerne"
        name="subject"
        required
        error={state.errors.subject}
        options={subjects}
        placeholder="Choisissez un sujet"
        defaultValue={defaultSubject}
      />
      <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
        <Field label="Votre nom" name="lastName" required error={state.errors.lastName} autoComplete="family-name" />
        <Field label="Votre prénom" name="firstName" required error={state.errors.firstName} autoComplete="given-name" />
        <Field label="Votre e-mail professionnel" name="email" type="email" required error={state.errors.email} autoComplete="email" />
        <Field label="Votre numéro de téléphone mobile" name="phone" type="tel" error={state.errors.phone} autoComplete="tel" />
        <Select label="Vous êtes" name="role" required error={state.errors.role} options={roles} placeholder="Votre activité" />
        <Select
          label="Quand souhaitez-vous mettre en place votre projet ?"
          name="timing"
          error={state.errors.timing}
          options={timings}
          placeholder="Choisissez une échéance"
        />
      </div>
      <label className="block text-[13px] font-medium text-ink">
        Votre message <span className="text-red-600 dark:text-red-400">*</span>
        <textarea name="message" required rows={4} defaultValue={defaultMessage} className={fieldClass} />
        {state.errors.message ? <span className="mt-2 block text-[13px] font-normal normal-case tracking-normal text-red-600 dark:text-red-400">{state.errors.message}</span> : null}
      </label>
      <label className="flex items-start gap-2 text-sm leading-relaxed text-muted">
        <input name="consent" type="checkbox" className="mt-1 accent-[var(--accent)]" />
        <span>
          J’accepte d’être recontacté par Slowfintech au sujet de cette demande. Je pourrai me désinscrire à tout moment.
        </span>
      </label>
      {state.errors.consent ? <p className="text-sm text-red-600 dark:text-red-400">{state.errors.consent}</p> : null}
      {state.status === "error" ? <p className="text-sm text-red-600 dark:text-red-400">{state.message}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="btn-accent inline-flex h-12 items-center rounded-full px-8 text-[15px] font-medium transition-[filter] hover:brightness-110 disabled:opacity-60"
      >
        {pending ? "Envoi…" : "Envoyer"}
      </button>
      <p className="text-xs leading-relaxed text-muted">
        Les informations de ce formulaire servent à répondre à votre demande. Elles ne sont pas revendues. Le détail figure dans la politique de confidentialité.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  error,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  error?: string;
  autoComplete?: string;
}) {
  return (
    <label className="block text-[13px] font-medium text-ink">
      {label} {required ? <span className="text-red-600 dark:text-red-400">*</span> : null}
      <input name={name} type={type} required={required} autoComplete={autoComplete} className={fieldClass} />
      {error ? <span className="mt-2 block text-[13px] font-normal normal-case tracking-normal text-red-600 dark:text-red-400">{error}</span> : null}
    </label>
  );
}

function Select({
  label,
  name,
  required,
  error,
  options,
  placeholder,
  defaultValue = "",
}: {
  defaultValue?: string;
  label: string;
  name: string;
  required?: boolean;
  error?: string;
  options: readonly { value: string; label: string }[];
  placeholder: string;
}) {
  return (
    <label className="block text-[13px] font-medium text-ink">
      {label} {required ? <span className="text-red-600 dark:text-red-400">*</span> : null}
      <select name={name} required={required} defaultValue={defaultValue} className={fieldClass}>
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error ? <span className="mt-2 block text-[13px] font-normal normal-case tracking-normal text-red-600 dark:text-red-400">{error}</span> : null}
    </label>
  );
}
