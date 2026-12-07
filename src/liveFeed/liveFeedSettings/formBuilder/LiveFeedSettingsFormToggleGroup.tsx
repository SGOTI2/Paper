import { Field } from "@base-ui/react/field";
import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";

const toggleClassName =
  "px-3 py-1.5 whitespace-nowrap border first:rounded-l last:rounded-r border-gray-800 hover:bg-gray-800 hover:border-gray-700 data-pressed:bg-blue-500/30 data-pressed:border-blue-500 data-pressed:hover:bg-blue-500/10 data-pressed:hover:border-blue-500/30";

export default function LiveFeedSettingsFormToggleGroup<
  Value extends string = string,
>({
  options,
  title,
  currentValue,
  useRaw,
  ...props
}: {
  options: readonly Value[];
  currentValue: Value | undefined;
  useRaw?: boolean;
  title: string;
} & ToggleGroup.Props<Value> &
  React.RefAttributes<HTMLDivElement>) {
  return (
    <Field.Root className="flex w-full max-w-64 flex-col items-start gap-1">
      <Field.Label className="text-sm font-bold text-white">
        {title}
      </Field.Label>
      <ToggleGroup
        aria-label={title}
        className="flex"
        defaultValue={[currentValue ?? options[0]]}
        {...props}
      >
        {options.map((option) => (
          <Toggle
            key={option}
            value={useRaw ? option : option.toLowerCase()}
            className={toggleClassName}
          >
            {option}
          </Toggle>
        ))}
      </ToggleGroup>
    </Field.Root>
  );
}
