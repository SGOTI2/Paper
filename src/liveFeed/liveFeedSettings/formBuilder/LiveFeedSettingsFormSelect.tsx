import { Select } from "@base-ui/react/select";
import type * as React from "react";
import { MdCheck } from "react-icons/md";
import {
  CaretDownIcon,
  CaretUpDownIcon,
  CaretUpIcon,
} from "./LiveFeedSettingsFormCarets";

const arrowClassName =
  "z-1 flex h-4 w-full cursor-default items-center justify-center text-center text-xs before:absolute before:left-0 before:h-full before:w-full before:content-[''] bg-gray-800";

// Specify: defaultValue
export default function LiveFeedSettingsFormSelect<Value>({
  options,
  title,
  convertToKey,
  renderOption,
  ...props
}: {
  options: readonly Value[];
  title: string;
  convertToKey: (option: Value) => string;
  renderOption: (option: Value) => React.ReactNode;
} & Select.Root.Props<Value> &
  React.RefAttributes<HTMLDivElement>) {
  return (
    <div className="flex flex-col items-start gap-1">
      <Select.Root itemToStringValue={convertToKey} {...props}>
        <Select.Label className="cursor-default text-sm font-bold text-white">
          {title}
        </Select.Label>
        <Select.Trigger
          className={
            "flex min-h-8 min-w-[16rem] items-center justify-between gap-3 pl-2 pr-1 py-1.5 text-sm border border-gray-800 rounded text-white select-none \
           hover:not-data-disabled:bg-neutral-800 \
           active:not-data-disabled:bg-blue-500/30 active:not-data-disabled:border-blue-500 \
           data-pressed:bg-blue-500/30 data-pressed:border-blue-500 \
           data-disabled:border-neutral-400 data-disabled:text-neutral-400 \
           focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-white"
          }
        >
          <Select.Value>{renderOption}</Select.Value>
          <Select.Icon>
            <CaretUpDownIcon />
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner
            className="outline-hidden select-none z-10"
            sideOffset={4}
          >
            <Select.Popup
              className={
                "group min-w-(--anchor-width) origin-(--transform-origin) \
              data-[side=none]:translate-y-px data-[side=none]:min-w-[calc(var(--anchor-width)+1.75rem)] \
              \
              transition-[scale,opacity] duration-100 ease-out \
              \
              data-[side=none]:data-starting-style:scale-100 data-[side=none]:data-starting-style:opacity-100 \
              data-starting-style:scale-[0.95] data-starting-style:opacity-0 \
              \
              data-[side=none]:data-ending-style:transition-none data-[side=none]:data-starting-style:transition-none \
              data-ending-style:scale-[0.95] data-ending-style:opacity-0 \
              \
              bg-clip-padding outline-hidden shadow-black/12 \
              border border-blue-500 rounded \
              bg-gray-800 text-white shadow-none"
              }
            >
              <Select.ScrollUpArrow
                className={`${arrowClassName} top-0 data-[side=none]:before:-top-full`}
              >
                <CaretUpIcon />
              </Select.ScrollUpArrow>
              <Select.List className="relative py-1 scroll-py-6 overflow-y-auto max-h-(--available-height)">
                {options.map((option) => (
                  <Select.Item
                    key={convertToKey(option)}
                    value={option}
                    className="group/item grid cursor-default grid-cols-[1rem_1fr] items-start gap-2 py-1.5 pr-4 pl-2.5 text-sm outline-hidden select-none data-highlighted:bg-blue-500/70 data-highlighted:text-white"
                  >
                    <Select.ItemIndicator className="col-start-1 flex items-center justify-center self-start relative top-[0.2em]">
                      <MdCheck />
                    </Select.ItemIndicator>
                    <Select.ItemText className="col-start-2 flex flex-col gap-0.5">
                      {renderOption(option)}
                    </Select.ItemText>
                  </Select.Item>
                ))}
              </Select.List>
              <Select.ScrollDownArrow
                className={`${arrowClassName} bottom-0 data-[side=none]:before:-bottom-full`}
              >
                <CaretDownIcon />
              </Select.ScrollDownArrow>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </div>
  );
}
