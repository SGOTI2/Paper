import { Separator } from "@base-ui/react/separator";
import { produce } from "immer";
import { useState } from "react";
import Version from "../../Version.tsx";
import LiveFeedSettingsFormSwitch from "../formBuilder/LiveFeedSettingsFormSwitch.tsx";
import LiveFeedSettingsFormToggleGroup from "../formBuilder/LiveFeedSettingsFormToggleGroup.tsx";
import { LiveFeed } from "../liveFeedConfig.ts";

export default function LiveFeedSettingsVersion({
  currentConfig,
  setNewConfig,
}: {
  currentConfig: LiveFeed.Version.Config;
  setNewConfig: (newConfig: LiveFeed.Version.Config) => void;
}) {
  const [tempConfig, setTempConfig] =
    useState<LiveFeed.Version.Config>(currentConfig);

  return (
    <div className="flex gap-3 overflow-hidden">
      <div className="min-w-lg">
        <div className="flex flex-col gap-3 overflow-y-scroll">
          <h4 className="text-2xl font-bold">Version General</h4>

          <LiveFeedSettingsFormSwitch
            title={"Enabled"}
            currentValue={tempConfig.enabled}
            onCheckedChange={(checked) =>
              setTempConfig(
                produce((draft) => {
                  draft.enabled = checked;
                }),
              )
            }
          />
          <LiveFeedSettingsFormToggleGroup
            options={LiveFeed.Version.Prefix}
            title={"Version Prefix"}
            currentValue={tempConfig.prefix}
            useRaw={true}
            onValueChange={(selectionArray) =>
              LiveFeed.toggleGroupSetRaw(
                selectionArray,
                LiveFeed.Version.Prefix,
                (newFormat) =>
                  setTempConfig(
                    produce((draft) => {
                      draft.prefix = newFormat;
                    }),
                  ),
              )
            }
          />
          <LiveFeedSettingsFormToggleGroup
            options={LiveFeed.Version.Hash}
            title={"Hash Prefix"}
            currentValue={tempConfig.hash}
            useRaw={true}
            onValueChange={(selectionArray) =>
              LiveFeed.toggleGroupSetRaw(
                selectionArray,
                LiveFeed.Version.Hash,
                (newFormat) =>
                  setTempConfig(
                    produce((draft) => {
                      draft.hash = newFormat;
                    }),
                  ),
              )
            }
          />
          <LiveFeedSettingsFormToggleGroup
            options={LiveFeed.Version.UserId}
            title={"User ID"}
            currentValue={tempConfig.userId}
            useRaw={true}
            onValueChange={(selectionArray) =>
              LiveFeed.toggleGroupSetRaw(
                selectionArray,
                LiveFeed.Version.UserId,
                (newFormat) =>
                  setTempConfig(
                    produce((draft) => {
                      draft.userId = newFormat;
                    }),
                  ),
              )
            }
          />
          <LiveFeedSettingsFormToggleGroup
            options={LiveFeed.Version.Fingerprint}
            title={"UDID"}
            currentValue={tempConfig.fingerprint}
            useRaw={true}
            onValueChange={(selectionArray) =>
              LiveFeed.toggleGroupSetRaw(
                selectionArray,
                LiveFeed.Version.Fingerprint,
                (newFormat) =>
                  setTempConfig(
                    produce((draft) => {
                      draft.fingerprint = newFormat;
                    }),
                  ),
              )
            }
          />
          <button
            type="button"
            className="flex px-3 py-1.5 bg-blue-500 w-fit rounded"
            onClick={() => setNewConfig(tempConfig)}
          >
            Save Version Settings
          </button>
        </div>
      </div>
      <Separator orientation="vertical" className="min-w-px bg-gray-800 my-3" />
      <div className="text-nowrap w-full overflow-x-scroll overflow-y-hidden flex flex-col justify-between my-3">
        <small className="text-gray-500 italic -mt-0.5">Preview</small>
        <div>
          <Version config={tempConfig} />
        </div>
      </div>
    </div>
  );
}
