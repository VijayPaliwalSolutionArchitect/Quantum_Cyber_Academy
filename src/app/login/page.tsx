import { LoginForm } from "@/components/auth/LoginForm";

export const metadata = {
  title: "Sign In",
  description: "Sign in to your Quantum Cyber Academy student, mentor or admin account.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const sp = await searchParams;
  return (
    <main className="qca-shell py-14 lg:py-20">
      <LoginForm nextPath={sp.next} />
    </main>
  );
}
