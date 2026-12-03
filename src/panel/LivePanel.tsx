import { type ReactNode, useContext, useEffect } from "react";
import { MdWarning } from "react-icons/md";
import { FeedManager } from "../lib/feedManager";
import type { Task, VisualFeed } from "../lib/networking/types";
import Cell from "./Cell";

function LivePanelError({ children }: { children: ReactNode }) {
  return (
    <h6 className="h-full flex items-center justify-center text-red-500">
      <MdWarning className="size-12 me-2" />
      {children}
    </h6>
  );
}

export default function LivePanel({
  feedSettings,
}: {
  feedSettings: VisualFeed;
}) {
  const feedManager = useContext(FeedManager);

  useEffect(() => {
    (async () => {
      await feedManager.acquireFeed(feedSettings);
    })();
  }, [feedManager, feedSettings]);

  const feed = feedManager.feeds[feedSettings.feedID];

  return (
    <div
      className="rounded border border-gray-700 bg-gray-800 py-5 px-4 lg:min-w-xl w-full min-h-64 shadow-[8px_8px_0px] shadow-gray-950/40 inline-flex flex-col overflow-hidden"
      style={{ fontFamily: "JetBrains Mono" }}
    >
      <h4 className="text-lg lg:text-3xl font-bold">{feedSettings.name}</h4>
      <div className="flex-1 relative overflow-hidden mt-3">
        {(!feed && (
          <LivePanelError>
            Feed "{feedSettings.name}"({feedSettings.feedID}) doesn't exist in
            feedManager yet
          </LivePanelError>
        )) ||
          (feed.isAcquiring && (
            <LivePanelError>Acquiring Live Feed</LivePanelError>
          )) ||
          (!feed.available && (
            <LivePanelError>
              Feed Unavilable - Not attempting to connect
            </LivePanelError>
          )) ||
          (feed.data.length === 0 && (
            <h6 className="h-full flex items-center justify-center text-gray-500">
              No Parts
            </h6>
          )) || (
            <div className="border border-gray-700 overflow-y-scroll h-full">
              <table className="w-full text-left table-fixed border-separate border-spacing-0">
                <thead className="table-header-group h-8 sticky top-0 z-10">
                  <tr>
                    <th className="border border-gray-700 bg-gray-800 py-1 ps-2 w-32">
                      Status
                    </th>
                    <th className="border border-gray-700 bg-gray-800 py-1 ps-2 w-32 lg:w-auto">
                      Name
                    </th>
                    <th className="border border-gray-700 bg-gray-800 py-1 ps-2 w-32 lg:w-auto">
                      Subteam
                    </th>
                    <th className="border border-gray-700 bg-gray-800 py-1 ps-2 w-24">
                      Priority
                    </th>
                    <th className="border border-gray-700 bg-gray-800 py-1 ps-2 w-20">
                      Part
                    </th>
                    <th className="border border-gray-700 bg-gray-800 py-1 ps-2 w-12">
                      QTY
                    </th>
                    <th className="border border-gray-700 bg-gray-800 py-1 ps-2 w-32 lg:w-auto">
                      Due
                    </th>
                    <th className="border border-gray-700 bg-gray-800 py-1 ps-2 w-32 lg:w-auto">
                      Owner
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {((feed?.data ?? []) as Task[]).map((task) => (
                    <tr
                      className="leading-none overflow-hidden h-4"
                      key={task.id}
                    >
                      {(Object.keys(task) as Array<keyof Task>)
                        .filter(
                          (k) => k !== "id" && k !== "machine" && k !== "raw",
                        )
                        .map((dataKey) => (
                          <Cell
                            task={task}
                            dataKey={dataKey}
                            key={task.id + dataKey}
                          />
                        ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
      </div>
      <div />
    </div>
  );
}
