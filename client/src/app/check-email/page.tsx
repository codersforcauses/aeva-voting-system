import type { Metadata } from "next";

import AuthShell from "@/components/auth/auth-shell";
import CheckEmailForm from "@/components/auth/check-email-form";

export const metadata: Metadata = {
  title: "Check your email",
  description: "Check your inbox for your AEVA Voting sign-in link.",
};

export default function CheckEmailPage() {
  return (
    <AuthShell>
      <CheckEmailForm />
    </AuthShell>
  );
}
