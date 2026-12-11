import { useContext, useMemo } from "react";
import { AuthContext } from "../auth/AuthWrapper";
import { fingerprint } from "../auth/Fingerprinting";
import type { LiveFeed } from "./liveFeedSettings/liveFeedConfig";

declare const __BUILD_TIME__: string;
declare const __GIT_HASH__: string;
declare const __MODIFIED__: string;
declare const __VERSION__: string;

export const obfuscate = (text: string) => {
  return text
    .split("-")
    .map((v) => v.slice(0, 3) + "*".repeat(v.length - 3))
    .join("-");
};

export default function LiveFeedVersion({
  config,
}: {
  config: LiveFeed.Version.Config;
}) {
  const auth = useContext(AuthContext);

  const userIdText = useMemo(() => {
    switch (config.userId) {
      case "Postfix":
        return auth.user?.uid.slice(auth.user?.uid.length - 10);

      case "Prefix":
        return auth.user?.uid.slice(0, 10);

      default:
        return auth.user?.uid;
    }
  }, [config.userId, auth.user?.uid]);

  const fignerprintText = useMemo(() => {
    switch (config.fingerprint) {
      case "Minimal":
        return obfuscate(fingerprint).replaceAll("*", "");

      case "Prefix Unhyphenated":
        return obfuscate(fingerprint).replaceAll("*", "").replaceAll("-", "");

      default:
        return obfuscate(fingerprint);
    }
  }, [config.fingerprint]);

  if (!config.enabled) return null;

  return (
    <>
      {config.showPAPER && "PAPER"}{" "}
      {config.showVersion &&
        (config.prefix ?? "") +
          __VERSION__ +
          (__VERSION__.at(0) === "0" ? "(ALPHA)" : "")}
      {config.showHash && (config.hash ?? "") + __GIT_HASH__}
      {__MODIFIED__ !== "0" && config.showModified && (
        <>
          {" "}
          <span className="bg-blue-500 p-1 rounded text-white">
            + {__MODIFIED__} @ {__BUILD_TIME__}
          </span>
        </>
      )}
      <br />
      {config.userId && (
        <>
          {userIdText}
          <br />
        </>
      )}
      {config.fingerprint && fignerprintText}
    </>
  );
}
