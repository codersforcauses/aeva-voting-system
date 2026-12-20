import type { Metadata } from "next";

import AuthShell from "@/components/auth/auth-shell";
import LoginForm from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Member sign in",
  description: "Sign in to AEVA Voting with a secure one-time code.",
};

export default function LoginPage() {
  return (
    <AuthShell>
      <LoginForm />
    </AuthShell>
  );
}
