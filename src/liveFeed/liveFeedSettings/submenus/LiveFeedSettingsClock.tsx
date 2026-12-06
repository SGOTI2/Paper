import { Separator } from "@base-ui/react/separator";
import { produce } from "immer";
import { useState } from "react";
import { toTitleCase } from "../../../lib/util.ts";
import LiveFeedClock from "../../LiveFeedClock";
import LiveFeedSettingsFormSwitch from "../formBuilder/LiveFeedSettingsFormSwitch.tsx";
import LiveFeedSettingsFormToggleGroup from "../formBuilder/LiveFeedSettingsFormToggleGroup";
import LiveFeedSettingsTabs from "../LiveFeedSettingsTabs";
import { LiveFeed } from "../liveFeedConfig.ts";

export default function LiveFeedSettingsClock({
  currentClockConfig,
  setNewConfig,
}: {
  currentClockConfig: LiveFeed.Clock.Config;
  setNewConfig: (newConfig: LiveFeed.Clock.Config) => void;
}) {
  const [tempClockConfig, setTempClockConfig] =
    useState<LiveFeed.Clock.Config>(currentClockConfig);

  return (
    <div className="flex gap-3 overflow-hidden">
      <LiveFeedSettingsTabs
        rootClassName="min-w-lg"
        tabs={[
          {
            name: "General",
            content: (
              <div className="flex flex-col gap-3 overflow-y-scroll">
                <h4 className="text-2xl font-bold">Clock General</h4>

                <LiveFeedSettingsFormSwitch
                  title={"Enabled"}
                  currentValue={tempClockConfig.enabled}
                  onCheckedChange={(checked) =>
                    setTempClockConfig(
                      produce((draft) => {
                        draft.enabled = checked;
                      }),
                    )
                  }
                />
                <button
                  type="button"
                  className="flex px-3 py-1.5 bg-blue-500 w-fit rounded"
                  onClick={() => setNewConfig(tempClockConfig)}
                >
                  Save Clock Settings
                </button>
              </div>
            ),
          },
          {
            name: "Date",
            content: (
              <div className="flex flex-col gap-3 overflow-y-scroll">
                <h4 className="text-2xl font-bold">Date</h4>

                <LiveFeedSettingsFormSwitch
                  title={"Enabled"}
                  currentValue={tempClockConfig.date.enabled}
                  onCheckedChange={(checked) =>
                    setTempClockConfig(
                      produce((draft) => {
                        draft.date.enabled = checked;
                      }),
                    )
                  }
                />
                <LiveFeedSettingsFormToggleGroup
                  options={LiveFeed.Clock.EraFormats.map(toTitleCase)}
                  title={"Era Format"}
                  currentValue={tempClockConfig.date.eraFormat}
                  onValueChange={(selectionArray) =>
                    LiveFeed.toggleGroupSet(
                      selectionArray,
                      LiveFeed.Clock.EraFormats,
                      (newFormat) =>
                        setTempClockConfig(
                          produce((draft) => {
                            draft.date.eraFormat = newFormat;
                          }),
                        ),
                    )
                  }
                />
                <LiveFeedSettingsFormToggleGroup
                  options={LiveFeed.Clock.YearFormats.map(toTitleCase)}
                  title={"Year Format"}
                  currentValue={tempClockConfig.date.yearFormat}
                  onValueChange={(selectionArray) =>
                    LiveFeed.toggleGroupSet(
                      selectionArray,
                      LiveFeed.Clock.YearFormats,
                      (newFormat) =>
                        setTempClockConfig(
                          produce((draft) => {
                            draft.date.yearFormat = newFormat;
                          }),
                        ),
                    )
                  }
                />
                <LiveFeedSettingsFormToggleGroup
                  options={LiveFeed.Clock.MonthFormats.map(toTitleCase)}
                  title={"Month Format"}
                  currentValue={tempClockConfig.date.monthFormat}
                  onValueChange={(selectionArray) =>
                    LiveFeed.toggleGroupSet(
                      selectionArray,
                      LiveFeed.Clock.MonthFormats,
                      (newFormat) =>
                        setTempClockConfig(
                          produce((draft) => {
                            draft.date.monthFormat = newFormat;
                          }),
                        ),
                    )
                  }
                />
                <LiveFeedSettingsFormToggleGroup
                  options={LiveFeed.Clock.WeekdayFormats.map(toTitleCase)}
                  title={"Weekday Format"}
                  currentValue={tempClockConfig.date.weekdayFormat}
                  onValueChange={(selectionArray) =>
                    LiveFeed.toggleGroupSet(
                      selectionArray,
                      LiveFeed.Clock.WeekdayFormats,
                      (newFormat) =>
                        setTempClockConfig(
                          produce((draft) => {
                            draft.date.weekdayFormat = newFormat;
                          }),
                        ),
                    )
                  }
                />
                <LiveFeedSettingsFormToggleGroup
                  options={LiveFeed.Clock.DayFormats.map(toTitleCase)}
                  title={"Day Format"}
                  currentValue={tempClockConfig.date.dayFormat}
                  onValueChange={(selectionArray) =>
                    LiveFeed.toggleGroupSet(
                      selectionArray,
                      LiveFeed.Clock.DayFormats,
                      (newFormat) =>
                        setTempClockConfig(
                          produce((draft) => {
                            draft.date.dayFormat = newFormat;
                          }),
                        ),
                    )
                  }
                />
              </div>
            ),
          },
          {
            name: "Time",
            content: (
              <div className="flex flex-col gap-3 overflow-y-scroll">
                <h4 className="text-2xl font-bold">Time</h4>

                <LiveFeedSettingsFormSwitch
                  title={"Enabled"}
                  currentValue={tempClockConfig.time.enabled}
                  onCheckedChange={(checked) =>
                    setTempClockConfig(
                      produce((draft) => {
                        draft.time.enabled = checked;
                      }),
                    )
                  }
                />
                <LiveFeedSettingsFormToggleGroup
                  options={LiveFeed.Clock.HourFormats.map(toTitleCase)}
                  title={"Hour Format"}
                  currentValue={tempClockConfig.time.hourFormat}
                  onValueChange={(selectionArray) =>
                    LiveFeed.toggleGroupSet(
                      selectionArray,
                      LiveFeed.Clock.HourFormats,
                      (newFormat) =>
                        setTempClockConfig(
                          produce((draft) => {
                            draft.time.hourFormat = newFormat;
                          }),
                        ),
                    )
                  }
                />
                <LiveFeedSettingsFormToggleGroup
                  options={LiveFeed.Clock.MinuteFormats.map(toTitleCase)}
                  title={"Minute Format"}
                  currentValue={tempClockConfig.time.minuteFormat}
                  onValueChange={(selectionArray) =>
                    LiveFeed.toggleGroupSet(
                      selectionArray,
                      LiveFeed.Clock.MinuteFormats,
                      (newFormat) =>
                        setTempClockConfig(
                          produce((draft) => {
                            draft.time.minuteFormat = newFormat;
                          }),
                        ),
                    )
                  }
                />
                <LiveFeedSettingsFormToggleGroup
                  options={LiveFeed.Clock.SecondFormats.map(toTitleCase)}
                  title={"Second Format"}
                  currentValue={tempClockConfig.time.secondFormat}
                  onValueChange={(selectionArray) =>
                    LiveFeed.toggleGroupSet(
                      selectionArray,
                      LiveFeed.Clock.SecondFormats,
                      (newFormat) =>
                        setTempClockConfig(
                          produce((draft) => {
                            draft.time.secondFormat = newFormat;
                          }),
                        ),
                    )
                  }
                />
                <LiveFeedSettingsFormSwitch
                  title={"12 Hour Time"}
                  currentValue={tempClockConfig.time.hour12}
                  onCheckedChange={(checked) =>
                    setTempClockConfig(
                      produce((draft) => {
                        draft.time.hour12 = checked;
                      }),
                    )
                  }
                />
              </div>
            ),
          },
        ]}
      />
      <Separator orientation="vertical" className="min-w-px bg-gray-800 my-3" />
      <div className="text-nowrap w-full overflow-x-scroll overflow-y-hidden flex flex-col justify-between my-3">
        <small className="text-gray-500 italic -mt-0.5">Preview</small>
        <div>
          <LiveFeedClock config={tempClockConfig} />
        </div>
      </div>
    </div>
  );
}
