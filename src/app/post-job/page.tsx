import type { Metadata } from "next";
import { submitJob } from "@/lib/actions";
import { JobForm } from "@/components/forms/JobForm";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Post a job",
  description: "Advertise your vacancy to job seekers across Rwanda for free on Workline.",
};

export default function PostJobPage() {
  return (
    <>
      <PageHeader eyebrow="For employers" title="Post a job">
        Fill in the details below. Our team reviews every listing, usually within 24 hours.
      </PageHeader>
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <JobForm action={submitJob} />
      </div>
    </>
  );
}
