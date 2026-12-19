import { X } from "lucide-react";
import { DM_Sans } from "next/font/google";
import * as React from "react";

import { cn } from "@/lib/utils";

// Preview changes at /dev/alerts. Edit sample messages in src/app/dev/alerts/page.tsx.

// Load the Figma font for alerts without changing the font on the rest of the page.
const dmSans = DM_Sans({ subsets: ["latin"] });

// Each variant pairs a screen reader label with a visible symbol and colours.
// Edit the colour values in src/styles/globals.css under --color-alert-*.
const alertVariants = {
  info: {
    label: "Information",
    symbol: "!",
    className: "border-alert-info-border bg-alert-info",
  },
  caution: {
    label: "Caution",
    symbol: "!",
    className: "border-alert-caution-border bg-alert-caution",
  },
  error: {
    label: "Error",
    symbol: "×",
    className: "border-alert-error-border bg-alert-error",
  },
  success: {
    label: "Success",
    symbol: "✓",
    className: "border-alert-success-border bg-alert-success",
  },
};

// Shared appearance for all four variants. The alert shrinks on narrow screens.
const alertBaseClasses = cn(
  dmSans.className,
  "flex w-full max-w-[340px] items-start gap-2.5", // Width and space between columns
  "rounded-lg border px-3.5 py-3", // Corners, border and inner padding
  "text-alert-foreground text-sm leading-6 font-normal tracking-[0.5px]", // Body text
);

// Keep the close button easy to tap (44px) without making the alert taller.
const closeButtonClasses = cn(
  "-my-2.5 -mr-2.5 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-md",
  "hover:bg-black/5 active:bg-black/10",
  "focus-visible:outline-2 focus-visible:outline-current",
);

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Select the colours and default symbol. Defaults to "info". */
  variant?: keyof typeof alertVariants;
  /** Replace the left symbol for this alert only, e.g. with a timer icon. */
  icon?: React.ReactNode;
  /** Optional heading above the message. */
  title?: string;
  /** The message between the opening and closing Alert tags. */
  children: React.ReactNode;
  /** Pass a function to show a close button. The parent decides when to hide the alert. */
  onDismiss?: () => void;
}

/**
 * The cn helper merges shared styles, variant colours and page overrides.
 * Pass className to change one alert, e.g. className="max-w-full".
 * A ref gives the parent access to the outer div.
 *
 * @example <Alert>Check your email for a six-digit code.</Alert>
 * @example <Alert variant="error" title="Code not recognised">Try again.</Alert>
 * @example <Alert variant="success" onDismiss={onClose}>Votes submitted!</Alert>
 */
const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  (
    { variant = "info", icon, title, children, onDismiss, className, ...props },
    ref,
  ) => {
    const { label, symbol, className: variantClasses } = alertVariants[variant];

    // Link each close button to its own message, even with several alerts on screen.
    const messageId = React.useId();

    // A dismissible error uses ! on the left so only the close button shows ×.
    const defaultIcon = variant === "error" && onDismiss ? "!" : symbol;

    // Screen readers announce errors immediately. Other messages can wait.
    // A caller can override this role for a time-sensitive warning.
    const defaultRole = variant === "error" ? "alert" : "status";

    return (
      <div
        ref={ref}
        role={defaultRole}
        className={cn(alertBaseClasses, variantClasses, className)}
        {...props}
      >
        {/* Left icon. Screen readers use the text label below instead. */}
        <span
          aria-hidden="true"
          className="flex h-6 shrink-0 items-center text-base font-medium"
        >
          {icon ?? defaultIcon}
        </span>

        {/* Let long messages wrap while keeping the icon and close button in place. */}
        <div id={messageId} className="min-w-0 flex-1 wrap-anywhere">
          <span className="sr-only">{label}: </span>
          {title && <div className="text-base font-medium">{title}</div>}
          {children}
        </div>

        {/* Omit onDismiss to keep the message visible, e.g. for a form error. */}
        {onDismiss && (
          <button
            type="button"
            aria-label="Dismiss alert"
            aria-describedby={messageId}
            className={closeButtonClasses}
            onClick={onDismiss}
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        )}
      </div>
    );
  },
);
Alert.displayName = "Alert";

export { Alert };
