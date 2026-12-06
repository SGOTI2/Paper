export namespace LiveFeed {
  export namespace Clock {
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

    export const HourFormats = ["numeric", "2-digit"] as const;
    export const MinuteFormats = ["numeric", "2-digit"] as const;
    export const SecondFormats = ["numeric", "2-digit"] as const;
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
        hourFormat?: (typeof HourFormats)[number];
        minuteFormat?: (typeof MinuteFormats)[number];
        secondFormat?: (typeof SecondFormats)[number];
        hour12: boolean;
      };
    };
  }

  export namespace Grid {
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
  export function toggleGroupSet<T extends readonly string[]>(
    groupSelections: string[],
    options: T,
    set: (selection: T[number] | undefined) => void,
  ): void {
    const selection =
      groupSelections.length > 0 ? groupSelections[0].toLowerCase() : undefined;

    if (selection && !(options as readonly string[]).includes(selection)) {
      console.error(
        `Failed to convert format back, it cannot be used: ${selection}`,
      );
      return;
    }

    set(selection);
  }
}
