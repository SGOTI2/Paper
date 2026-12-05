// biome-ignore lint/correctness/noUnusedVariables: It doesn't know what it's talking about, it is used across livefeed
namespace LiveFeed {
  namespace Clock {
    export const EraFormats = ["long", "short", "narrow"] as const;
    export const YearFormats = ["numeric", "2-digit"] as const;
    export const MonthFormats = [
      "numeric",
      "2-digit",
      "long",
      "short",
      "narrow",
    ] as const;
    export const WeekdayFormats = ["long", "short", "narrow"] as const;
    export const DayFormats = ["numeric", "2-digit"] as const;
    export type Config = {
      enabled: boolean;
      timezone: string | undefined;
      date: {
        enabled: boolean;
        eraFormat?: (typeof EraFormats)[number];
        yearFormat?: (typeof YearFormats)[number];
        monthFormat?: (typeof MonthFormats)[number];
        weekdayFormat?: (typeof WeekdayFormats)[number];
        dayFormat?: (typeof DayFormats)[number];
      };
      time: {
        enabled: boolean;
      };
    };
  }

  namespace Grid {
    export type Config = {
      breakpoints: {
        name: string;
        size: number;
        cols: number;
      }[];
    };
  }

  export type Config = {
    clock: Clock.Config;
    grid: Grid.Config;
  };
}
