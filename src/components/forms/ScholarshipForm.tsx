"use client";

import { useActionState } from "react";
import { adminCreateScholarship } from "@/lib/actions";
import { FUNDING_TYPES, STUDY_LEVELS } from "@/lib/constants";
import { Field, FieldGroup, FormMessage, Select, SubmitButton } from "./FormBits";

export function ScholarshipForm() {
  const [state, action] = useActionState(adminCreateScholarship, {});
  return (
    <form action={action} className="space-y-6">
      <FieldGroup title="Scholarship">
        <Field label="Title" name="title" required className="sm:col-span-2">
          <input id="title" name="title" required maxLength={160} className="field" placeholder="e.g. Mastercard Foundation Scholars Program" />
        </Field>
        <Field label="Provider / university" name="provider" required>
          <input id="provider" name="provider" required maxLength={120} className="field" />
        </Field>
        <Field label="Country of study" name="country" required>
          <input id="country" name="country" required maxLength={60} className="field" placeholder="e.g. Rwanda" />
        </Field>
        <Field label="Study level" name="level" required>
          <Select name="level" options={STUDY_LEVELS} required placeholder="Choose a level" />
        </Field>
        <Field label="Funding" name="funding" required>
          <Select name="funding" options={FUNDING_TYPES} required placeholder="Choose funding" />
        </Field>
        <Field label="Field of study" name="fieldOfStudy">
          <input id="fieldOfStudy" name="fieldOfStudy" maxLength={160} className="field" placeholder="e.g. STEM, Public Health" />
        </Field>
        <Field label="Deadline" name="deadline">
          <input id="deadline" name="deadline" type="date" className="field" />
        </Field>
        <Field label="Official application link" name="applyUrl" required className="sm:col-span-2">
          <input id="applyUrl" name="applyUrl" type="url" required placeholder="https://" className="field" />
        </Field>
        <Field label="Logo" name="logo" hint="PNG, JPG, WebP or SVG, up to 2 MB" className="sm:col-span-2">
          <input id="logo" name="logo" type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" className="field" />
        </Field>
      </FieldGroup>
      <FieldGroup title="Details">
        <Field label="Description" name="description" required className="sm:col-span-2">
          <textarea id="description" name="description" required rows={6} className="field" />
        </Field>
        <Field label="Eligibility" name="eligibility" className="sm:col-span-2">
          <textarea id="eligibility" name="eligibility" rows={4} className="field" />
        </Field>
        <Field label="Benefits" name="benefits" className="sm:col-span-2">
          <textarea id="benefits" name="benefits" rows={3} className="field" />
        </Field>
        <label className="flex items-center gap-2 text-sm font-medium sm:col-span-2">
          <input type="checkbox" name="featured" className="size-4 accent-brand" /> Feature on the home page
        </label>
      </FieldGroup>
      <FormMessage state={state} />
      <SubmitButton>Publish scholarship</SubmitButton>
    </form>
  );
}
