import { Separator } from "@base-ui/react";
import { cnw } from "../../../lib/tailwindUtil";

export default function LiveFeedSettingsFormSectionSeperator({
  title,
  desc,
}: {
  title: React.ReactNode;
  desc?: React.ReactNode;
}) {
  return (
    <>
      <Separator orientation="vertical" className="mt-2 h-px bg-gray-800" />
      <div>
        <h5 className={cnw("text-xl font-bold", "mb-2", !desc)}>{title}</h5>
        {desc && <p className="mb-2 text-sm text-gray-500">{desc}</p>}
      </div>
    </>
  );
}
