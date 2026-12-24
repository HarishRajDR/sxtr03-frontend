"use client";

import { Loader } from "lucide-react";
import {
  Button as RACButton,
  type ButtonProps as RACButtonProps,
} from "react-aria-components/Button";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { twMerge } from "tailwind-merge";
import { tv } from "tailwind-variants";
import { focusRing } from "@/lib/utils";

export interface ButtonProps extends RACButtonProps {
  /** @default 'primary' */
  variant?: "primary" | "secondary" | "destructive" | "quiet";
}

export const button = tv({
  extend: focusRing,
  base: "relative inline-flex items-center justify-center gap-2 flex-shrink-0 border border-white/10 h-9 box-border px-3.5 py-0 [&:has(>svg:only-child)]:px-0 [&:has(>svg:only-child)]:h-8 [&:has(>svg:only-child)]:w-8 font-sans font-medium text-sm text-center transition rounded-xl cursor-pointer [-webkit-tap-highlight-color:transparent] data-[pressed]:scale-98",
  variants: {
    variant: {
      primary: "bg-yellow-500 hover:bg-yellow-600 text-background",
      secondary:
        "border-black/10 bg-neutral-900 hover:bg-neutral-800 text-neutral-100",
      destructive:
        "bg-red-700 hover:bg-red-800 data-[pressed]:bg-red-900 text-white",
      quiet:
        "border-0 bg-transparent hover:bg-neutral-900 text-neutral-500 hover:text-white",
    },
    isDisabled: {
      true: "hover:bg-neutral-800 border-transparent bg-neutral-800 text-neutral-600 forced-colors:text-[GrayText] cursor-not-allowed",
    },
    isPending: {
      true: "text-transparent",
    },
  },
  defaultVariants: {
    variant: "primary",
  },
  compoundVariants: [
    {
      variant: "quiet",
      isDisabled: true,
      class: "bg-transparent",
    },
  ],
});

export function Button(props: ButtonProps) {
  return (
    <RACButton
      {...props}
      className={composeRenderProps(props.className, (className, renderProps) =>
        button({ ...renderProps, variant: props.variant, className }),
      )}
    >
      {composeRenderProps(props.children, (children, { isPending }) => (
        <>
          {children}
          {isPending && (
            <span
              aria-hidden
              className="flex absolute inset-0 justify-center items-center"
            >
              <Loader
                className={twMerge(
                  "motion-safe:animate-spin h-4 w-4",
                  props.variant === "primary" ? "text-black" : "text-white",
                )}
              />
            </span>
          )}
        </>
      ))}
    </RACButton>
  );
}
