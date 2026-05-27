"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Input, type InputProps } from "@/components/ui/input";

export interface PasswordInputProps
  extends Omit<InputProps, "type"> {
  iconClassName?: string;
}

export const PasswordInput = React.forwardRef<
  HTMLInputElement,
  PasswordInputProps
>(({ className, iconClassName, onBlur, ...props }, ref) => {
  const [visible, setVisible] = React.useState(false);

  function hidePassword() {
    setVisible(false);
  }

  return (
    <div className="relative">
      <LockIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
      <Input
        ref={ref}
        type={visible ? "text" : "password"}
        className={cn("pl-12 pr-12", className)}
        onBlur={(event) => {
          hidePassword();
          onBlur?.(event);
        }}
        {...props}
      />
      <button
        type="button"
        aria-label="按住显示密码"
        className={cn(
          "absolute right-4 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded text-slate-500 transition-colors hover:text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2",
          iconClassName,
        )}
        onMouseDown={(event) => {
          event.preventDefault();
          setVisible(true);
        }}
        onMouseUp={hidePassword}
        onMouseLeave={hidePassword}
        onTouchStart={(event) => {
          event.preventDefault();
          setVisible(true);
        }}
        onTouchEnd={hidePassword}
        onTouchCancel={hidePassword}
      >
        <EyeIcon className="h-5 w-5" />
      </button>
    </div>
  );
});

PasswordInput.displayName = "PasswordInput";

function EyeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function LockIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      aria-hidden="true"
    >
      <rect width="18" height="11" x="3" y="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}
