import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata = {
  title: "Create Account",
  description: "Register for Quantum Cyber Academy as an adult, university or supervised school learner.",
};

export default function RegisterPage() {
  return (
    <main className="qca-shell py-14 lg:py-20">
      <RegisterForm />
    </main>
  );
}
