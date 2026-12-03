import { useCallback, useEffect, useRef, useState } from "react";

export default function useIsVirtualKeyboardOpen() {
  const [isVirtualKeyboardOpen, setIsVirtualKeyboardOpen] =
    useState<boolean>(false);

  const prevHeight = useRef<number>(0);
  const elementHeightLimited = useRef<HTMLDivElement | null>(null);

  const listener = useCallback(() => {
    if (!window.visualViewport) return;
    // The visual viewport is the visual portion of a screen excluding on-screen keyboards,
    // areas outside of a pinch-zoom area, or any other on-screen artifact that doesn't scale with the dimensions of a page.
    const visualViewportHeight = window.visualViewport.height;
    const visualOn =
      visualViewportHeight !== prevHeight.current &&
      window.visualViewport.width > window.visualViewport.height;
    if (elementHeightLimited.current) {
      if (visualOn) {
        elementHeightLimited.current.style.height = `${visualViewportHeight}px`;
      } else {
        elementHeightLimited.current.style.height = "";
      }
    }
    setIsVirtualKeyboardOpen(visualOn);
  }, []);

  useEffect(() => {
    if (!window.visualViewport) return;
    prevHeight.current = window.innerHeight;

    window.visualViewport.addEventListener("resize", listener);
    return () => {
      if (!window.visualViewport) return;
      window.visualViewport.removeEventListener("resize", listener);
    };
  }, [listener]);

  return { isVirtualKeyboardOpen, elementHeightLimited };
}
