"use client";

import { composeRenderProps } from "react-aria-components/composeRenderProps";
import {
  Link as AriaLink,
  type LinkProps as AriaLinkProps,
} from "react-aria-components/Link";
import { tv } from "tailwind-variants";
import { focusRing } from "@/lib/utils";

interface LinkProps extends AriaLinkProps {
  variant?: "primary" | "secondary";
}

const styles = tv({
  extend: focusRing,
  base: "underline disabled:no-underline disabled:cursor-default forced-colors:disabled:text-[GrayText] transition rounded-xs [-webkit-tap-highlight-color:transparent]",
  variants: {
    variant: {
      primary:
        "text-yellow-500 underline decoration-yellow-500/60 hover:decoration-yellow-500",
      secondary:
        "text-neutral-300 underline decoration-neutral-300/70 hover:decoration-neutral-300",
    },
  },
  defaultVariants: {
    variant: "primary",
  },
});

export function Link(props: LinkProps) {
  return (
    <AriaLink
      {...props}
      className={composeRenderProps(props.className, (className, renderProps) =>
        styles({ ...renderProps, className, variant: props.variant }),
      )}
    />
  );
}
