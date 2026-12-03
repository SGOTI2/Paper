import { useEffect, useRef } from "react";

export default function Time() {
  const timeRef = useRef<HTMLHeadingElement>(null);
  const dateRef = useRef<HTMLHeadingElement>(null); // Because I'm up so late I'd figure it should refresh T_T

  useEffect(() => {
    function setTime() {
      if (!timeRef.current || !dateRef.current) return;

      const now = new Date();

      timeRef.current.textContent = now.toLocaleTimeString(undefined);
      dateRef.current.textContent = now.toLocaleDateString(undefined, {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    }
    setTime();

    const intervalId = setInterval(setTime, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <>
      <h3 className="text-base md:text-xl" ref={dateRef}>
        Invalid
      </h3>
      <h1 className="text-3xl md:text-5xl" ref={timeRef}>
        00:00
      </h1>
    </>
  );
}
