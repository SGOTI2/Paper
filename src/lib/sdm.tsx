import { useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { AuthContext } from "../auth/AuthWrapper";
import { fingerprint } from "../auth/Fingerprinting";
import { UnifiedStaticData, USDUsingStoredConfig } from "./unifiedStaticData";
import { FeedManager } from "./feedManager";

declare const __BUILD_TIME__: string;
declare const __GIT_HASH__: string;
declare const __MODIFIED__: string;
declare const __VERSION__: string;

// State Debug Machine
export function SDM({ children }: { children: ReactNode }) {
  const targetWord = "sdmdebug";
  const buffer = useRef("");
  const [displaySDM, setDisplaySDM] = useState<boolean>(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key.length !== 1) return;

      buffer.current += e.key.toLowerCase();
      buffer.current = buffer.current.slice(-targetWord.length);
      if (buffer.current === targetWord) {
        setDisplaySDM((displaying) => !displaying)
        buffer.current = "";
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      {children}
      {displaySDM && <SDM_/>}
    </>
  )
}

function SDM_() {
  const authContext = useContext(AuthContext);
  const unifiedStaticData = useContext(UnifiedStaticData);
  const feedManager = useContext(FeedManager);

  return <p className="absolute top-1 right-1 p-2 bg-black/70 text-white font-mono text-xs overflow-y-scroll h-full z-10000">
    SDM: V1.0<br/>
    VERSION: {__VERSION__}<br/>
    GIT HASH: {__GIT_HASH__}<br/>
    {__MODIFIED__ != "0" && <>
      | MODIFIED: +{__MODIFIED__}<br/>
    </>}
    BUILD TIME: {__BUILD_TIME__}<br/>
    UID: {authContext.user?.uid}<br/>
    FINGERPRINT: {fingerprint}<br/>
    --- AUTH ---<br/>
    CLAIMS VALID: {authContext.claims ? "True" : "False"}<br/>
    | VERFIED: {authContext.claims?.verified ? "True" : "False"}<br/>
    | FEED ALLOW: {authContext.claims?.feedAllow ? "True" : "False"}<br/>
    | TABLET ALLOW: {authContext.claims?.tabletAllowed ? "True" : "False"}<br/>
    DEVICE ALLOW: {authContext.isAllowedThisDevice ? "True" : "False"}<br/>
    --- USD ---<br/>
    USD MODIFED (STORED) CONFIG: {USDUsingStoredConfig ? "True" : "False"}<br/>
    USD MACHINE LENGTH: {unifiedStaticData.machines.length}<br/>
    USD MACHINE MAPPING LENGTH: {Object.keys(unifiedStaticData.machineMapping).length}<br/>
    {Object.entries(unifiedStaticData.machineMapping).map(([machine, name]) => <>
      | MACHINE {machine} -&gt; {name}<br/>
    </>)}
    USD SUBTEAM PREFIX LENGTH: {Object.keys(unifiedStaticData.subteamPrefixes).length}<br/>
    {unifiedStaticData.subteamPrefixes.map((prefix, i) => <>
      | PREFIX 0b{i.toString(2).padStart(4,"0")} -&gt; {prefix}<br/>
    </>)}
    USD SINNCT LENGTH: {Object.keys(unifiedStaticData.SINNCT).length}<br/>
    {Object.entries(unifiedStaticData.SINNCT).map(([studentId, student]) => <>
      | STUDENT ID {studentId} -&gt; {student}<br/>
    </>)}
    USD SUBTEAM MAPPING LENGTH: {Object.keys(unifiedStaticData.subteamMapping).length}<br/>
    {Object.entries(unifiedStaticData.subteamMapping).map(([subteamId, subteam]) => <>
      | SUBTEAM ID {subteamId} -&gt; {subteam}<br/>
    </>)}
    --- FEEDS ---<br/>
    FEEDS: {Object.keys(feedManager.feeds).length}<br/>
    {Object.entries(feedManager.feeds).map(([feedId, feed], index) => <>
      - FEED {index+1} - <br/>
      FEED {index+1} ID: {feedId} <br/>
      FEED {index+1} DEPENDENT: {feed.isDependent ? "True" : "False"} <br/>
      {feed.isDependent ? <>
        | PARENT FEED: {feed.hookFeedId}<br/>
      </> : <>
        | DEPENDENT FEEDS: {feed.hooks.join(", ")}<br/>
      </>}
      FEED {index+1} AVAILABLE: {feed.available ? "True" : "False"} <br/>
      FEED {index+1} IS ACQUIRING: {feed.isAcquiring ? "True" : "False"} <br/>
      FEED {index+1} LAST UPDATE: {feed.latestUpdate.toISOString()} <br/>
      FEED {index+1} DATA LENGTH: {feed.data.length} <br/>
      | FEED {index+1} DATA PREVIEW: {feed.data.slice(0,5).map((task, i) => {
        return (i !== 0 ? ", " : "") + task.name;
      })} <br/>
    </>)}
  </p>
}