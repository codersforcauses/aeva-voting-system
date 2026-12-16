"use client";

import Link from "next/link";
import {
  ClipboardEvent,
  FormEvent,
  KeyboardEvent,
  useEffect,
  useRef,
  useState,
} from "react";

import { Button } from "@/components/ui/button";

const CODE_LENGTH = 6;

export default function CheckEmailForm() {
  const [email, setEmail] = useState("name@email.com");
  const [code, setCode] = useState<string[]>(Array(CODE_LENGTH).fill(""));
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    const storedEmail = window.sessionStorage.getItem("aeva-login-email");
    if (storedEmail) setEmail(storedEmail);
  }, []);

  function updateDigit(index: number, value: string) {
    const digit = value.replace(/\D/g, "").slice(-1);
    const nextCode = [...code];
    nextCode[index] = digit;
    setCode(nextCode);

    if (digit && index < CODE_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handleKeyDown(
    index: number,
    event: KeyboardEvent<HTMLInputElement>,
  ) {
    if (event.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }

  function handlePaste(event: ClipboardEvent<HTMLInputElement>) {
    const pastedCode = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, CODE_LENGTH);

    if (!pastedCode) return;

    event.preventDefault();
    setCode(
      Array.from(
        { length: CODE_LENGTH },
        (_, index) => pastedCode[index] ?? "",
      ),
    );
    inputRefs.current[Math.min(pastedCode.length, CODE_LENGTH) - 1]?.focus();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <div className="w-full">
      <h1 className="text-foreground text-[clamp(1.5rem,2.5vw,2.25rem)] font-semibold tracking-tight">
        Check your email
      </h1>
      <p className="text-muted-foreground mt-[clamp(0.75rem,1.5vw,1rem)] text-[clamp(0.875rem,1.2vw,1rem)] leading-relaxed">
        Enter the 6-digit code we sent to{" "}
        <span className="text-foreground">{email}</span>.
      </p>

      <form onSubmit={handleSubmit} className="mt-[clamp(1.25rem,2.5vw,2rem)]">
        <fieldset>
          <legend className="sr-only">Six-digit verification code</legend>
          <div className="grid grid-cols-6 gap-[clamp(0.375rem,1.2vw,0.75rem)]">
            {code.map((digit, index) => (
              <input
                key={index}
                ref={(element) => {
                  inputRefs.current[index] = element;
                }}
                type="text"
                inputMode="numeric"
                autoComplete={index === 0 ? "one-time-code" : "off"}
                pattern="[0-9]*"
                maxLength={1}
                value={digit}
                aria-label={`Verification code digit ${index + 1}`}
                onChange={(event) => updateDigit(index, event.target.value)}
                onKeyDown={(event) => handleKeyDown(index, event)}
                onPaste={handlePaste}
                className="border-input bg-background text-foreground focus-visible:border-primary focus-visible:ring-primary/20 aspect-square min-w-0 rounded-md border text-center text-[clamp(1.125rem,2vw,1.5rem)] font-semibold outline-none focus-visible:ring-4"
              />
            ))}
          </div>
        </fieldset>

        <Button
          type="submit"
          className="mt-[clamp(1rem,2vw,1.5rem)] h-[clamp(2.75rem,4vw,3.25rem)] w-full rounded-md text-[clamp(0.875rem,1.4vw,1rem)]"
        >
          Verify
        </Button>
      </form>

      <div className="mt-[clamp(1.25rem,2.5vw,2rem)] flex flex-col items-center gap-[clamp(1.25rem,2.5vw,2rem)] text-[clamp(0.875rem,1.2vw,1rem)]">
        <button
          type="button"
          className="text-muted-foreground hover:text-foreground focus-visible:ring-ring rounded-sm underline underline-offset-4 focus-visible:ring-2 focus-visible:outline-none"
        >
          Resend code
        </button>
        <Link
          href="/login"
          className="text-muted-foreground hover:text-foreground focus-visible:ring-ring rounded-sm underline underline-offset-4 focus-visible:ring-2 focus-visible:outline-none"
        >
          Wrong email?
        </Link>
      </div>
    </div>
  );
}
