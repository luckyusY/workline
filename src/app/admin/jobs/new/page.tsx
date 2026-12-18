import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth";
import { adminCreateJob } from "@/lib/actions";
import { JobForm } from "@/components/forms/JobForm";
import { BackLink } from "@/components/DetailParts";

export default function NewJobPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <BackLink href="/admin?tab=jobs">Dashboard</BackLink>
      <h1 className="font-display mb-8 mt-4 text-3xl font-bold">New job</h1>
      <Suspense fallback={null}>
        <Guarded />
      </Suspense>
    </div>
  );
}

async function Guarded() {
  await requireAdmin();
  return <JobForm action={adminCreateJob} admin />;
}
