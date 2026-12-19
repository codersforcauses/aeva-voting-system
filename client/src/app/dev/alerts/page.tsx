"use client";

import { CircleAlert } from "lucide-react";
import { notFound } from "next/navigation";
import { useRef, useState } from "react";

import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

// These examples use local sample text. Edit shared styles in src/components/ui/alert.tsx.

// Sign-in examples. Set the heading with title and write the message inside Alert.
// The code attempts and wait times are fixed examples from the design.
function SignInAlerts() {
  return (
    <>
      <Alert variant="error" title="Code not recognised">
        Check the code and try again, or request a new one.
      </Alert>
      <Alert variant="error" icon="!">
        That email looks wrong. Check it.
      </Alert>
      <Alert icon="i">Check spam. Wait a minute. Try another email.</Alert>
      <Alert variant="error" icon="!">
        Code incorrect. 2 tries left.
      </Alert>
      <Alert icon="i">Too many tries. Try again in 15 minutes.</Alert>
      <Alert variant="error" title="Membership not confirmed">
        We could not match these details to an eligible membership.
      </Alert>
    </>
  );
}

// Edit the countdown, candidate list and submission messages here.
function VotingAlerts() {
  return (
    <>
      {/* The countdown overrides the usual caution colours and role to signal urgency. */}
      <Alert
        variant="caution"
        role="alert"
        icon={<CircleAlert className="size-4" />}
        className="bg-alert-urgent text-alert-urgent-foreground border-0 px-3 text-[13px]/6 tracking-normal"
      >
        30 seconds left — submit your vote now.
      </Alert>
      <Alert variant="error" title="Could not load candidates">
        Check your connection and try again.
      </Alert>
      <Alert variant="caution" title="Submission not confirmed">
        We lost the connection before we could confirm your vote. Check the
        status before trying to submit again.
      </Alert>
      <Alert>Results will be shown only if enabled by AGM admins.</Alert>
    </>
  );
}

// Add a screen here to create both its button and its preview.
// The first entry is selected when the page opens.
const exampleScreens = [
  { label: "Sign in", content: <SignInAlerts /> },
  { label: "Voting", content: <VotingAlerts /> },
];

function ScreenExamples() {
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <section className="flex min-w-0 flex-col gap-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">Examples</h2>
        <div
          role="group"
          aria-label="Example screen"
          className="bg-muted flex rounded-lg p-1"
        >
          {exampleScreens.map((screen, index) => {
            // Use the same selection for the button colour and screen readers.
            const isSelected = index === selectedIndex;
            return (
              <Button
                key={screen.label}
                variant={isSelected ? "default" : "ghost"}
                size="sm"
                className="h-8 cursor-pointer"
                aria-pressed={isSelected}
                onClick={() => setSelectedIndex(index)}
              >
                {screen.label}
              </Button>
            );
          })}
        </div>
      </div>
      {exampleScreens[selectedIndex].content}
    </section>
  );
}

// The parent controls visibility. Alert calls onDismiss when the user closes it.
function DismissibleAlertExample() {
  const [isVisible, setIsVisible] = useState(true);
  const headingRef = useRef<HTMLHeadingElement>(null);

  function restoreAlert() {
    setIsVisible(true);
    // The restore button disappears. Focus the heading so Tab reaches the close button.
    headingRef.current?.focus();
  }

  return (
    <>
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="border-border border-t pt-6 text-lg font-semibold"
      >
        Dismissible alert
      </h2>
      {/* After dismissal, autoFocus moves keyboard focus to the restore button. */}
      {isVisible ? (
        <Alert
          variant="success"
          title="Votes submitted!"
          onDismiss={() => setIsVisible(false)}
        >
          Your votes have been recorded.
        </Alert>
      ) : (
        <Button autoFocus variant="outline" onClick={restoreAlert}>
          Show alert again
        </Button>
      )}
    </>
  );
}

// Open /dev/alerts to compare the base variants with the screen examples.
export default function AlertPreview() {
  // Keep the preview out of production.
  if (process.env.NODE_ENV !== "development") notFound();

  return (
    <div className="mx-auto max-w-[372px] px-4 pt-10 pb-20 md:max-w-[776px]">
      <h1 className="border-border border-b pb-5 text-3xl font-semibold">
        Alerts
      </h1>
      {/* Stack the sections on phones and show two columns from the md breakpoint. */}
      <div className="mt-7 grid gap-10 md:grid-cols-2 md:gap-16">
        <section className="flex min-w-0 flex-col gap-6">
          <h2 className="text-lg font-semibold md:leading-10">Variants</h2>
          <Alert>Info Alert</Alert>
          <Alert variant="caution">Caution Alert</Alert>
          <Alert variant="error">Error Alert</Alert>
          <Alert variant="success">Success Alert</Alert>
          <DismissibleAlertExample />
        </section>
        <ScreenExamples />
      </div>
    </div>
  );
}
