import {
  NumberField,
  type NumberFieldRootProps,
} from "@base-ui/react/number-field";
import * as React from "react";
import { MdAdd, MdRemove } from "react-icons/md";
import { cnw } from "../../../lib/tailwindUtil";

const stepperClasses =
  "flex min-h-8.5 min-w-8.5 items-center justify-center bg-clip-padding outline-0 select-none text-white \
  border border-gray-800 rounded \
  hover:not-data-disabled:bg-gray-800 hover:not-data-disabled:border-gray-700 active:not-data-disabled:bg-gray-800 \
  data-disabled:border-gray-400 data-disabled:text-gray-400";

export default function LiveFeedSettingsFormNumberInput({
  title,
  currentValue,
  isInvalid,
  ...props
}: {
  title: string;
  currentValue: number;
  isInvalid?: boolean;
} & Omit<NumberFieldRootProps, "ref"> &
  React.RefAttributes<HTMLDivElement>) {
  const id = React.useId();
  return (
    <NumberField.Root
      id={id}
      defaultValue={currentValue}
      className="flex flex-col items-start gap-1"
      {...props}
    >
      <label
        htmlFor={id}
        className="cursor-ew-resize text-sm font-bold text-white"
      >
        {title}
      </label>
      <NumberField.Group className="flex h-8.5">
        <NumberField.Decrement
          className={`${stepperClasses} border-r-0 rounded-r-none`}
        >
          <MdRemove />
        </NumberField.Decrement>
        <NumberField.ScrubArea className="cursor-ew-resize font-bold select-none">
          <NumberField.Input
            className={cnw(
              "h-full w-full border px-2 \
               text-left text-sm font-normal tabular-nums text-white any-pointer-coarse:text-base \
               border-gray-800 bg-gray-900 \
               focus:z-1 focus:outline-2 focus:-outline-offset-1 focus:outline-blue-500 focus:bg-blue-500/30",
              "bg-red-500/10! text-red-500!",
              !!isInvalid,
            )}
          />
          <NumberField.ScrubAreaCursor className="drop-shadow-[0_1px_1px_#0008] filter z-1000">
            <CursorGrowIcon />
          </NumberField.ScrubAreaCursor>
        </NumberField.ScrubArea>
        <NumberField.Increment
          className={`${stepperClasses} border-l-0 rounded-l-none`}
        >
          <MdAdd />
        </NumberField.Increment>
      </NumberField.Group>
    </NumberField.Root>
  );
}

function CursorGrowIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg
      width="26"
      height="14"
      viewBox="0 0 24 14"
      fill="black"
      stroke="white"
      {...props}
      style={{ display: "block", ...props.style }}
    >
      <title>Value Slider Control Icon</title>
      <path d="M19.5 5.5L6.49737 5.51844V2L1 6.9999L6.5 12L6.49737 8.5L19.5 8.5V12L25 6.9999L19.5 2V5.5Z" />
    </svg>
  );
}
