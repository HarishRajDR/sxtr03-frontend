"use client";

import {
  SwitchButton,
  SwitchField,
  type SwitchFieldProps,
  type ValidationResult,
} from "react-aria-components/Switch";
import { tv } from "tailwind-variants";
import { composeTailwindRenderProps, focusRing } from "@/lib/utils";
import { Description, FieldError } from "./Field";

export interface SwitchProps extends Omit<SwitchFieldProps, "children"> {
  children: React.ReactNode;
  description?: string;
  errorMessage?: string | ((validation: ValidationResult) => string);
}

const track = tv({
  extend: focusRing,
  base: "flex h-5 w-9 box-border px-px items-center shrink-0 cursor-default rounded-full transition duration-200 ease-in-out shadow-inner border border-transparent font-sans",
  variants: {
    isSelected: {
      false: "bg-neutral-800 group-pressed:bg-neutral-700 border-neutral-400",
      true: "bg-neutral-300 forced-colors:bg-[Highlight]! group-pressed:bg-neutral-200",
    },
    isDisabled: {
      true: "bg-neutral-800 group-selected:bg-neutral-800 forced-colors:group-selected:bg-[GrayText]! border-neutral-900 forced-colors:border-[GrayText]",
    },
  },
});

const handle = tv({
  base: "h-4 w-4 transform rounded-full outline outline-1 -outline-offset-1 outline-transparent shadow-xs transition duration-200 ease-in-out",
  variants: {
    isSelected: {
      false: "translate-x-0 bg-neutral-300",
      true: "translate-x-[100%] bg-neutral-900",
    },
    isDisabled: {
      true: "forced-colors:outline-[GrayText]",
    },
  },
  compoundVariants: [
    {
      isSelected: false,
      isDisabled: true,
      class: "bg-neutral-700",
    },
    {
      isSelected: true,
      isDisabled: true,
      class: "bg-neutral-700",
    },
  ],
});

export function Switch({ children, ...props }: SwitchProps) {
  return (
    <SwitchField {...props} className="flex flex-col gap-1 group">
      <SwitchButton
        className={composeTailwindRenderProps(
          props.className,
          "group relative flex gap-2 items-center text-neutral-200 disabled:text-neutral-600 forced-colors:disabled:text-[GrayText] text-sm transition [-webkit-tap-highlight-color:transparent]",
        )}
      >
        {(renderProps) => (
          <>
            <div className={track(renderProps)}>
              <span className={handle(renderProps)} />
            </div>
            {children}
          </>
        )}
      </SwitchButton>
      {props.description && <Description>{props.description}</Description>}
      <FieldError>{props.errorMessage}</FieldError>
    </SwitchField>
  );
}
