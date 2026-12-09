export namespace LiveFeed {
  export namespace Version {
    export const Prefix = ["Ver. ", "v", "V"] as const;
    export const Hash = ["#", " @ ", "."] as const;
    export const UserId = ["Full", "Prefix", "Postfix"] as const;
    export const Fingerprint = [
      "Minimal",
      "Prefix w/ Stars",
      "Prefix Unhyphenated",
    ] as const;

    export type Config = {
      enabled: boolean;
      showPAPER: boolean;
      showVersion: boolean;
      showHash: boolean;
      showModified: boolean;
      prefix?: (typeof Prefix)[number];
      hash?: (typeof Hash)[number];
      userId?: (typeof UserId)[number];
      fingerprint?: (typeof Fingerprint)[number];
    };
  }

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
    export const TimezoneFormats = [
      "short",
      "long",
      "shortOffset",
      "longOffset",
      "shortGeneric",
      "longGeneric",
    ] as const;

    export const Locales = [
      { value: "default", name: "Device Default" },
      { value: "en-US", name: "English (United States)" },
      { value: "en-GB", name: "English (United Kingdom)" },
      { value: "en-CA", name: "English (Canada)" },
      { value: "fr-FR", name: "Français (France)" },
      { value: "fr-CA", name: "Français (Canada)" },
      { value: "de-DE", name: "Deutsch (Deutschland)" },
      { value: "ja-JP", name: "日本語 (日本)" },
      { value: "pt-BR", name: "Português (Brasil)" },
    ] as const;

    export const Timezones = [
      "Device Default",
      ...Intl.supportedValuesOf("timeZone"),
    ] as const;

    export type Config = {
      enabled: boolean;
      timezone?: (typeof Timezones)[number];
      locale?: (typeof Locales)[number]["value"] | string;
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
        timezoneFormat?: (typeof TimezoneFormats)[number];
        hour12: boolean;
      };
    };
  }

  export namespace Grid {
    export const BreakpointNames = ["lg", "md", "sm", "xs", "xxs"] as const;
    export const ResizeHandles = [
      "s",
      "w",
      "e",
      "n",
      "sw",
      "nw",
      "se",
      "ne",
    ] as const;
    export const Compactors = ["vertical", "horizonatal", "none"] as const;

    export type Config = {
      breakpoints: {
        name: (typeof BreakpointNames)[number];
        size: number;
        cols: number;
      }[];
      rowHeight: number;
      dragEnabled: boolean;
      compactor: (typeof Compactors)[number];
      dragBounded: boolean;
      resizeEnabled: boolean;
      resizeHandles: (typeof ResizeHandles)[number][];
    };
  }

  export const StatusBarPositions = ["top", "bottom", "left", "right"] as const;

  export type Config = {
    statusBarPosition: (typeof StatusBarPositions)[number];
    version: Version.Config;
    clock: Clock.Config;
    grid: Grid.Config;
  };

  export function toggleGroupSet<T extends readonly string[]>(
    groupSelections: string[],
    options: T,
    set: (selection: T[number] | undefined) => void,
  ): void {
    const selection =
      groupSelections.length > 0
        ? options[
            options.map((o) => o.toLowerCase()).indexOf(groupSelections[0])
          ]
        : undefined;

    if (selection && !(options as readonly string[]).includes(selection)) {
      console.error(
        `Failed to convert format back, it cannot be used: ${selection}`,
      );
      return;
    }

    set(selection);
  }

  export function toggleGroupSetRaw<T extends readonly string[]>(
    groupSelections: string[],
    options: T,
    set: (selection: T[number] | undefined) => void,
  ): void {
    const selection =
      groupSelections.length > 0 ? groupSelections[0] : undefined;

    if (selection && !(options as readonly string[]).includes(selection)) {
      console.error(
        `Failed to convert format back, it cannot be used: ${selection}`,
      );
      return;
    }

    set(selection);
  }

  export function toggleGroupSetRawList<T extends readonly string[]>(
    groupSelections: string[],
    options: T,
    set: (selection: T[number][]) => void,
  ): void {
    const selections: T[number][] = [];
    groupSelections.forEach((selection) => {
      if (!(options as readonly string[]).includes(selection)) {
        console.error(
          `Failed to convert format back, it cannot be used: ${selection}`,
        );
        return;
      }
      selections.push(selection);
    });

    set(selections);
  }
}
