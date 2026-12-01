import { MdWarning } from "react-icons/md";
import { type Task } from "../lib/Task";
import Cell from "../panel/Cell";
import { useContext, type ReactNode } from "react";
import { FeedManager } from "../lib/feedManager";
import { UnifiedStaticData } from "../lib/unifiedStaticData";
import TabletFeedAcquisition from "../tablet/TabletFeedAcquisition";

export default function AdminWorkload() {
  const feedManager = useContext(FeedManager);
  const unifiedStaticState = useContext(UnifiedStaticData);

  return <div className="p-5 overflow-y-scroll h-full">
    <h1 className="text-3xl font-bold">Workload</h1>
    <div>
      {/* <TabletFeedAcquisition /> */}
      Summery
    </div>
  </div>
}