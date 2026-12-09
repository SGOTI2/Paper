import { Slider } from "@base-ui/react/slider";

export default function LiveFeedSettingsFormSlider({
  title,
  ...props
}: {
  title: string;
} & Slider.Root.Props<number> &
  React.RefAttributes<HTMLDivElement>) {
  return (
    <Slider.Root {...props}>
      <Slider.Label className="cursor-default text-sm font-bold text-white">
        {title}
      </Slider.Label>
      <Slider.Control className="flex gap-4 w-64 touch-none items-center pb-3 pt-1 select-none">
        <Slider.Value className="cursor-default text-sm text-white" />
        <Slider.Track className="h-2 w-full select-none bg-gray-950 border-gray-500/30 border rounded">
          <Slider.Indicator className="select-none bg-blue-500 rounded" />
          <Slider.Thumb
            aria-label="Volume"
            className="size-5 border border-blue-500 bg-blue-900 select-none rounded-full mt-px \
            has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-white"
          />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  );
}
