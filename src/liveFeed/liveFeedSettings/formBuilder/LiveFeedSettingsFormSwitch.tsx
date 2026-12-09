import { Switch, type SwitchRootProps } from "@base-ui/react/switch";

export default function LiveFeedSettingsFormSwitch({
  title,
  currentValue,
  ...props
}: {
  currentValue: boolean;
  title: string;
} & Omit<SwitchRootProps, "ref"> &
  React.RefAttributes<HTMLElement>) {
  return (
    <label
      htmlFor={title.replace(" ", "")}
      className="flex w-full max-w-64 flex-col items-start gap-1 text-sm font-bold text-white"
    >
      {title}
      <Switch.Root
        id={title.replace(" ", "")}
        defaultChecked={currentValue}
        className={
          "flex h-6 w-13 shrink-0 border border-gray-800 rounded \
         data-checked:bg-blue-500/30 data-checked:border-blue-500 \
          data-disabled:opacity-40 \
          transition-[border-color,background-color] duration-150 ease-[ease]"
        }
        {...props}
      >
        <Switch.Thumb className="size-3.75 rounded translate-1 bg-gray-200 data-checked:translate-x-7.5 data-checked:bg-gray-200 transition-[translate,background-color] duration-150 ease-[ease]" />
      </Switch.Root>
    </label>
  );
}
