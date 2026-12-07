import { useEffect, useRef } from "react";
import { cnw } from "../lib/tailwindUtil";
import type { LiveFeed } from "./liveFeedSettings/liveFeedConfig";

export default function LiveFeedClock({
  config,
}: {
  config: LiveFeed.Clock.Config;
}) {
  const timeRef = useRef<HTMLHeadingElement>(null);
  const dateRef = useRef<HTMLHeadingElement>(null); // Because I'm up so late I'd figure it should refresh T_T

  useEffect(() => {
    function setTime() {
      const now = new Date();

      if (timeRef.current)
        timeRef.current.textContent = now.toLocaleTimeString(config.locale, {
          timeZone: config.timezone,
          hour: config.time.hourFormat,
          minute: config.time.minuteFormat,
          second: config.time.secondFormat,
          timeZoneName: config.time.timezoneFormat,
          hour12: config.time.hour12,
        });
      if (dateRef.current)
        dateRef.current.textContent = now.toLocaleDateString(config.locale, {
          timeZone: config.timezone,
          weekday: config.date.weekdayFormat,
          day: config.date.dayFormat,
          month: config.date.monthFormat,
          year: config.date.yearFormat,
          era: config.date.eraFormat,
        });
    }
    setTime();

    const intervalId = setInterval(setTime, 1000);

    return () => clearInterval(intervalId);
  }, [config]);

  if (!config.enabled) return null;

  return (
    <>
      {config.date.enabled && (
        <h3
          className={cnw(
            "text-base md:text-xl",
            "text-3xl! md:text-5xl!",
            !config.time.enabled,
          )}
          ref={dateRef}
        >
          Invalid
        </h3>
      )}
      {config.time.enabled && (
        <h1 className="text-3xl md:text-5xl" ref={timeRef}>
          00:00
        </h1>
      )}
    </>
  );
}
