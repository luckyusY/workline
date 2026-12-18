import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth";
import { BackLink } from "@/components/DetailParts";
import { ScholarshipForm } from "@/components/forms/ScholarshipForm";

export default function NewScholarshipPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <BackLink href="/admin?tab=scholarships">Dashboard</BackLink>
      <h1 className="font-display mb-8 mt-4 text-3xl font-bold">New scholarship</h1>
      <Suspense fallback={null}>
        <Guarded />
      </Suspense>
    </div>
  );
}

async function Guarded() {
  await requireAdmin();
  return <ScholarshipForm />;
}
