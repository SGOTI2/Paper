import { useState } from "react";
import LiveFeedClock from "./LiveFeedClock";
import LiveFeedGrid from "./LiveFeedGrid";
import PartCounter from "./LiveFeedPartCounter";
import LiveFeedVersion from "./LiveFeedVersion";
import LiveFeedSettings from "./liveFeedSettings/LiveFeedSettings";
import LiveFeedSettingsButton from "./liveFeedSettings/LiveFeedSettingsButton";
import type { LiveFeed } from "./liveFeedSettings/liveFeedConfig";

export default function LiveFeedMain() {
  const [liveFeedConfig, setLiveFeedConfig] = useState<LiveFeed.Config>({
    version: {
      enabled: true,
      showPAPER: true,
      prefix: "v",
      hash: " @ ",
      userId: "Full",
      fingerprint: "Minimal",
      showVersion: true,
      showHash: true,
      showModified: true,
    },
    clock: {
      enabled: true,
      timezone: undefined,
      locale: undefined,
      date: {
        enabled: true,
        eraFormat: "short",
        yearFormat: "numeric",
        monthFormat: "long",
        weekdayFormat: "long",
        dayFormat: "numeric",
      },
      time: {
        enabled: true,
        hourFormat: "2-digit",
        minuteFormat: "2-digit",
        secondFormat: "2-digit",
        timezoneFormat: undefined,
        hour12: true,
      },
    },
    grid: {
      breakpoints: [
        {
          name: "lg",
          size: 1200,
          cols: 12,
        },
        {
          name: "md",
          size: 996,
          cols: 10,
        },
      ],
      rowHeight: 100,
      resizeHandles: ["s", "w", "e", "n", "sw", "nw", "se", "ne"],
      compactor: "vertical",
      dragEnabled: true,
      dragBounded: false,
      resizeEnabled: true,
    },
  });

  const [settingsOpen, setSettingsOpen] = useState<boolean>(false);

  return (
    <div className="flex-1 pb-5 flex flex-col h-dvh overflow-y-scroll">
      <div className="flex justify-even px-5">
        <div className="flex-1 pt-5">
          <LiveFeedClock config={liveFeedConfig.clock} />
        </div>
        <small className="flex-1 text-center text-gray-500 pt-1 hidden lg:block">
          <LiveFeedVersion config={liveFeedConfig.version} />
        </small>
        <div className="flex-1 text-right pt-5">
          <h3 className="text-base md:text-xl">Parts</h3>
          <PartCounter />
        </div>
      </div>
      <LiveFeedGrid gridConfig={liveFeedConfig.grid} />
      <LiveFeedSettingsButton openModal={() => setSettingsOpen(true)} />
      <LiveFeedSettings
        liveFeedConfig={liveFeedConfig}
        setLiveFeedConfig={setLiveFeedConfig}
        openModal={settingsOpen}
        setOpenModal={setSettingsOpen}
      />
    </div>
  );
}
