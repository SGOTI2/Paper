import type { VisualFeed } from "../lib/networking/types";
import { USD } from "../lib/unifiedStaticData";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";
import { Responsive, useContainerWidth } from "react-grid-layout";
import LiveFeed from "./LiveFeed";
import type { LiveFeed as LiveFeedType } from "./liveFeedSettings/liveFeedConfig";

const visualFeeds: VisualFeed[] = USD.machines.map((machine, i) => {
  return {
    feedID: `machine${machine}`,
    name: USD.machineMapping[machine],
    hookFeed: true,
    hookFeedId: "allParts",
    hookCondition: (task) => {
      return task.raw.machine === machine;
    },
    position: { x: (i * 6) % 12, y: 0, w: 6, h: 2, static: false },
  };
});

export default function LiveFeedGrid({
  gridConfig,
}: {
  gridConfig: LiveFeedType.Grid.Config;
}) {
  const { width, containerRef, mounted } = useContainerWidth();

  return (
    <div ref={containerRef} className="flex-1">
      {mounted && (
        <Responsive
          breakpoints={Object.fromEntries(
            gridConfig.breakpoints.map((breakpoint) => [
              breakpoint.name,
              breakpoint.size,
            ]),
          )}
          cols={Object.fromEntries(
            gridConfig.breakpoints.map((breakpoint) => [
              breakpoint.name,
              breakpoint.cols,
            ]),
          )}
          width={width}
          resizeConfig={{
            handles: ["nw", "ne", "sw", "se", "n", "s", "e", "w"],
          }}
        >
          {visualFeeds.map((feed, i) => (
            <div key={i.toString()} data-grid={feed.position}>
              <LiveFeed feedSettings={feed} />
            </div>
          ))}
        </Responsive>
      )}
    </div>
  );
}
