import { LoginForm } from "./LoginForm";

export default function AdminLoginPage() {
  return (
    <div className="mx-auto max-w-sm py-10">
      <h1 className="font-display text-3xl font-bold">Admin sign in</h1>
      <p className="mt-2 text-muted">Manage jobs and scholarships on Workline.</p>
      <LoginForm />
    </div>
  );
}
