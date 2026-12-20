"use client";

import { Inter as FontSans } from "next/font/google";
import { useRef, useState } from "react";

import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { usePings } from "@/hooks/pings";
import { cn } from "@/lib/utils";

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const pingVariants = ["default", "secondary", "destructive", "ghost"] as const;

// This page uses a real server request to demonstrate the shared Alert component.
export default function Home() {
  const pingButtonRef = useRef<HTMLButtonElement>(null);
  const [showResponse, setShowResponse] = useState(false);

  // Request data only when the user presses Ping.
  // fetchStatus tracks network activity. status describes the result.
  const { data, fetchStatus, status, refetch } = usePings({ enabled: false });
  const isBusy = fetchStatus !== "idle";
  // Hide the previous result while a new request is running or paused.
  const canShowResult = showResponse && !isBusy;

  function sendPing(button: HTMLButtonElement) {
    if (isBusy) return;

    // Remember which of the four demo buttons triggered this alert.
    pingButtonRef.current = button;
    setShowResponse(true);
    void refetch();
  }

  function dismissResponse() {
    setShowResponse(false);
    // Return focus to Ping when the close button disappears.
    pingButtonRef.current?.focus();
  }

  return (
    <div
      className={cn(
        "dark flex min-h-screen flex-col items-center gap-4 px-4 py-24 font-sans sm:px-24",
        fontSans.variable,
      )}
    >
      <h1 className="text-primary text-3xl">Test title</h1>
      <h1 className="text-secondary text-3xl">Test title</h1>
      <h1 className="text-accent text-3xl">Test title</h1>
      <div className="bg-accent h-100 w-100 max-w-full">
        <h1 className="text-accent-foreground">wow</h1>
      </div>
      {/* Keep the demo buttons focusable while blocking repeated requests. */}
      {pingVariants.map((variant) => (
        <Button
          key={variant}
          variant={variant}
          aria-disabled={isBusy}
          className="aria-disabled:opacity-50"
          onClick={(event) => sendPing(event.currentTarget)}
        >
          {fetchStatus === "fetching" ? "Contacting the server…" : "Ping"}
        </Button>
      ))}

      {/* A paused request can resume, so keep this notice visible until it does. */}
      {fetchStatus === "paused" && (
        <Alert variant="caution">Waiting for a network connection.</Alert>
      )}

      {/* Edit the success and error messages for the Ping request here. */}
      {canShowResult && status === "success" && (
        <Alert variant="success" onDismiss={dismissResponse}>
          Response from server: {String(data)}
        </Alert>
      )}
      {canShowResult && status === "error" && (
        <Alert
          variant="error"
          title="Could not reach the server"
          onDismiss={dismissResponse}
        >
          Check your connection and try again.
        </Alert>
      )}
    </div>
  );
}
