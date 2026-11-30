import { useContext, useEffect } from "react";
import { UnifiedStaticData } from "../lib/unifiedStaticData";
import { FeedManager } from "../lib/feedManager";

export default function TabletFeedAcquisition() {
  const unifiedStaticState = useContext(UnifiedStaticData);
  const feedManager = useContext(FeedManager)

  useEffect(() => {
    unifiedStaticState.fscn.forEach((fscn) => {
      (async () => {
        await feedManager.acquireFeed(fscn)
      })();
    })
  }, [feedManager, unifiedStaticState.fscn])
  return <></>;
}