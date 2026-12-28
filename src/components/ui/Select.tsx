"use client";

import { ChevronDown } from "lucide-react";
import {
  Select as AriaSelect,
  type SelectProps as AriaSelectProps,
  Button,
  ListBox,
  type ListBoxItemProps,
  SelectValue,
  type ValidationResult,
} from "react-aria-components/Select";
import { tv } from "tailwind-variants";
import { composeTailwindRenderProps, focusRing } from "@/lib/utils";
import { Description, FieldError, Label } from "./Field";
import {
  DropdownItem,
  DropdownSection,
  type DropdownSectionProps,
} from "./ListBox";
import { Popover } from "./Popover";

const styles = tv({
  extend: focusRing,
  base: "flex items-center text-start gap-4 w-full font-sans border border-white/10 cursor-default rounded-lg pl-3 pr-2 h-9 min-w-[180px] transition bg-neutral-900 [-webkit-tap-highlight-color:transparent]",
  variants: {
    isDisabled: {
      false:
        "text-neutral-300 hover:bg-neutral-800 pressed:bg-neutral-600 group-invalid:outline group-invalid:outline-red-600 forced-colors:group-invalid:outline-[Mark]",
      true: "border-transparent text-neutral-600 forced-colors:text-[GrayText] bg-neutral-900 cursor-not-allowed",
    },
  },
});

export interface SelectProps<T, M extends "single" | "multiple">
  extends Omit<AriaSelectProps<T, M>, "children"> {
  label?: string;
  description?: string;
  errorMessage?: string | ((validation: ValidationResult) => string);
  items?: Iterable<T>;
  children: React.ReactNode | ((item: T) => React.ReactNode);
}

export function Select<T, M extends "single" | "multiple" = "single">({
  label,
  description,
  errorMessage,
  children,
  items,
  ...props
}: SelectProps<T, M>) {
  return (
    <AriaSelect
      {...props}
      className={composeTailwindRenderProps(
        props.className,
        "group flex flex-col gap-1 relative font-sans w-full",
      )}
    >
      {label && <Label>{label}</Label>}
      <Button className={styles}>
        <SelectValue className="flex-1 text-sm">
          {({ selectedText, defaultChildren }) =>
            selectedText || defaultChildren
          }
        </SelectValue>
        <ChevronDown
          aria-hidden
          className="w-4 h-4 text-neutral-400 forced-colors:text-[ButtonText] group-disabled:text-neutral-600 forced-colors:group-disabled:text-[GrayText]"
        />
      </Button>
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
      <Popover className="min-w-(--trigger-width) max-h-64 overflow-y-auto">
        <ListBox
          items={items}
          className="outline-hidden box-border p-1 [clip-path:inset(0_0_0_0_round_.75rem)] scrollbar-thin"
        >
          {children}
        </ListBox>
      </Popover>
    </AriaSelect>
  );
}

export function SelectItem(props: ListBoxItemProps) {
  return <DropdownItem {...props} />;
}

export function SelectSection<T>(props: DropdownSectionProps<T>) {
  return <DropdownSection {...props} />;
}
