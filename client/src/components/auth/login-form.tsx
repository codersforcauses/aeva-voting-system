"use client";

import { CircleAlert } from "lucide-react";
import { FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { authApi } from "@/lib/auth-api";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [isSendingCode, setIsSendingCode] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);
  function hasValidEmail() {
    if (/^\S+@\S+\.\S+$/.test(email)) return true;

    setStatus("");
    setError("Enter a valid email address.");
    return false;
  }

  async function handleSendCode() {
    if (!hasValidEmail()) return;

    setError("");
    setStatus("");
    setIsSendingCode(true);

    try {
      await authApi.requestLoginCode({ email });
      window.sessionStorage.setItem("aeva-login-email", email);
      setStatus("If the email is eligible, a new code is on its way.");
    } catch {
      setError("We couldn't send the code. Please try again.");
    } finally {
      setIsSendingCode(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!hasValidEmail()) return;

    if (!code.trim()) {
      setStatus("");
      setError("Enter the code from your email.");
      return;
    }

    setError("");
    setStatus("");
    setIsSigningIn(true);

    try {
      await authApi.verifyLoginCode({ email, code });
      setStatus("Code accepted.");
    } catch {
      setError("We couldn't verify that code. Please try again.");
    } finally {
      setIsSigningIn(false);
    }
  }

  return (
    <div className="w-full">
      <h2 className="text-foreground text-center text-[clamp(1.375rem,2.2vw,1.75rem)] font-semibold tracking-tight">
        Sign in
      </h2>
      <p className="text-muted-foreground mt-1 text-center text-sm leading-relaxed">
        Enter your email, request a code, then use it to continue.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3">
        <div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              aria-label="Email"
              placeholder="Email"
              value={email}
              required
              disabled={isSendingCode || isSigningIn}
              aria-invalid={Boolean(error)}
              aria-describedby="login-feedback"
              onChange={(event) => {
                setEmail(event.target.value);
                setError("");
                setStatus("");
              }}
              className="border-input bg-background text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-primary/20 h-11 min-w-0 flex-1 rounded-md border px-3 text-base transition-shadow outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-60"
            />
            <Button
              type="button"
              variant="outline"
              disabled={isSendingCode || isSigningIn}
              onClick={handleSendCode}
              className="h-11 shrink-0 px-4"
            >
              {isSendingCode ? "Sending..." : "Send code"}
            </Button>
          </div>
        </div>

        <div>
          <input
            id="code"
            name="code"
            type="text"
            autoComplete="one-time-code"
            aria-label="Code"
            placeholder="Code"
            value={code}
            required
            disabled={isSendingCode || isSigningIn}
            aria-invalid={Boolean(error)}
            aria-describedby="login-feedback"
            onChange={(event) => {
              setCode(event.target.value);
              setError("");
              setStatus("");
            }}
            className="border-input bg-background text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-primary/20 h-11 w-full rounded-md border px-3 text-base transition-shadow outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-60"
          />
        </div>

        <div id="login-feedback" aria-live="polite">
          {error && (
            <p
              role="alert"
              className="border-destructive/40 bg-destructive/10 text-destructive flex items-center gap-2 rounded-md border px-3 py-2 text-sm"
            >
              <CircleAlert aria-hidden="true" className="size-4 shrink-0" />
              {error}
            </p>
          )}
          {status && (
            <p className="border-primary/30 bg-secondary/50 text-secondary-foreground rounded-md border px-3 py-2 text-sm leading-relaxed">
              {status}
            </p>
          )}
        </div>

        <Button
          type="submit"
          disabled={isSendingCode || isSigningIn}
          className="h-11 w-full rounded-md text-base"
        >
          {isSigningIn ? "Signing in..." : "Sign in"}
        </Button>
      </form>
    </div>
  );
}
