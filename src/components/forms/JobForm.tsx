"use client";

import { useActionState, useEffect } from "react";
import Link from "next/link";
import type { FormState } from "@/lib/actions";
import { EXPERIENCE_LEVELS, JOB_CATEGORIES, JOB_TYPES, LOCATIONS } from "@/lib/constants";
import { Field, FieldGroup, FormMessage, Select, SubmitButton } from "./FormBits";

type Action = (prev: FormState, fd: FormData) => Promise<FormState>;

export function JobForm({ action, admin = false }: { action: Action; admin?: boolean }) {
  const [state, formAction] = useActionState(action, {});

  useEffect(() => {
    if (state.ok) window.scrollTo({ top: 0, behavior: "smooth" });
  }, [state.ok]);

  if (state.ok) {
    return (
      <div className="rounded-2xl border border-brand/30 bg-brand-soft p-8 text-center">
        <p className="font-display text-2xl font-bold text-brand">Thank you!</p>
        <p className="mx-auto mt-2 max-w-md text-ink/75">{state.message}</p>
        <Link href="/jobs" className="btn-primary mt-6">
          Browse jobs
        </Link>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-6">
      {/* Honeypot: hidden from people, bots fill it in. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <FieldGroup title="The role">
        <Field label="Job title" name="title" required className="sm:col-span-2">
          <input id="title" name="title" required maxLength={140} className="field" placeholder="e.g. Accountant" />
        </Field>
        <Field label="Category" name="category" required>
          <Select name="category" options={JOB_CATEGORIES} required placeholder="Choose a category" />
        </Field>
        <Field label="Job type" name="type" required>
          <Select name="type" options={JOB_TYPES} required placeholder="Choose a type" />
        </Field>
        <Field label="Location" name="location" required>
          <Select name="location" options={LOCATIONS} required placeholder="Choose a location" />
        </Field>
        <Field label="Experience level" name="experience">
          <Select name="experience" options={EXPERIENCE_LEVELS} placeholder="Any" />
        </Field>
        <Field label="Salary" name="salary" hint="Optional, e.g. RWF 600,000 / month or Negotiable">
          <input id="salary" name="salary" maxLength={80} className="field" />
        </Field>
        <Field label="Application deadline" name="deadline" hint="Leave empty if open until filled">
          <input id="deadline" name="deadline" type="date" className="field" />
        </Field>
        <Field label="Job description" name="description" required className="sm:col-span-2">
          <textarea id="description" name="description" required rows={8} maxLength={15000} className="field" placeholder="What will this person do? Who will they work with?" />
        </Field>
        <Field label="Requirements" name="requirements" className="sm:col-span-2">
          <textarea id="requirements" name="requirements" rows={5} maxLength={10000} className="field" placeholder="Qualifications, skills, languages…" />
        </Field>
      </FieldGroup>

      <FieldGroup title="Your organisation">
        <Field label="Company / organisation name" name="company" required>
          <input id="company" name="company" required maxLength={120} className="field" />
        </Field>
        <Field label="Logo" name="logo" hint="PNG, JPG, WebP or SVG, up to 2 MB">
          <input
            id="logo"
            name="logo"
            type="file"
            accept="image/png,image/jpeg,image/webp,image/svg+xml"
            className="field file:mr-3 file:rounded-lg file:border-0 file:bg-brand-soft file:px-3 file:py-1 file:text-sm file:font-medium file:text-brand"
          />
        </Field>
        {!admin && (
          <Field label="Your email" name="contactEmail" required hint="Not shown publicly. We use it to confirm the listing." className="sm:col-span-2">
            <input id="contactEmail" name="contactEmail" type="email" required className="field" />
          </Field>
        )}
      </FieldGroup>

      <FieldGroup title="How to apply">
        <Field label="Application link" name="applyUrl" hint="Your careers page or online form">
          <input id="applyUrl" name="applyUrl" type="url" placeholder="https://" className="field" />
        </Field>
        <Field label="Application email" name="applyEmail" hint="Candidates send their CV here">
          <input id="applyEmail" name="applyEmail" type="email" className="field" />
        </Field>
        <Field label="Instructions" name="howToApply" className="sm:col-span-2" hint="Documents needed, reference numbers, etc.">
          <textarea id="howToApply" name="howToApply" rows={3} maxLength={3000} className="field" />
        </Field>
        {admin && (
          <label className="flex items-center gap-2 text-sm font-medium sm:col-span-2">
            <input type="checkbox" name="featured" className="size-4 accent-brand" /> Feature this job on the home page
          </label>
        )}
      </FieldGroup>

      <FormMessage state={state} />
      <div className="flex flex-wrap items-center gap-4">
        <SubmitButton>{admin ? "Publish job" : "Submit for review"}</SubmitButton>
        {!admin && <p className="text-sm text-muted">Listings are free. We review each one before it goes live.</p>}
      </div>
    </form>
  );
}
