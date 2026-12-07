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

export default function Version({
  config,
}: {
  config: LiveFeed.Version.Config;
}) {
  const auth = useContext(AuthContext);

  const userIdText = useMemo(() => {
    if (config.userId === "Postfix")
      return auth.user?.uid.slice(auth.user?.uid.length - 10);
    else if (config.userId === "Prefix") return auth.user?.uid.slice(0, 10);
    return auth.user?.uid;
  }, [config.userId, auth.user?.uid]);

  if (!config.enabled) return null;

  return (
    <>
      {config.prefix}
      {__VERSION__}
      {config.hash}
      {__GIT_HASH__}{" "}
      {__MODIFIED__ !== "0" && (
        <span className="bg-blue-500 p-1 rounded text-white">
          + {__MODIFIED__} @ {__BUILD_TIME__}
        </span>
      )}
      <br />
      {config.userId && (
        <>
          {userIdText}
          <br />
        </>
      )}
      {obfuscate(fingerprint).replaceAll("*", "")}
    </>
  );
}
