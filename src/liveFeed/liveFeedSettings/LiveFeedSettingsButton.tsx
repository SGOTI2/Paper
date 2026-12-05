import { useEffect, useState } from "react";
import { MdSettings } from "react-icons/md";

export default function LiveFeedSettingsButton({
  openModal,
}: {
  openModal: () => void;
}) {
  const [lastMouseMove, setLastMouseMove] = useState<number>(0); // UNIX timestamp (ms)
  const [settingsVisable, setSettingsVisable] = useState<boolean>(false);

  useEffect(() => {
    function showSettingsMenu(_e: MouseEvent) {
      setLastMouseMove(Date.now());
    }

    const pingInterval = setInterval(
      () => setSettingsVisable(Date.now() - lastMouseMove < 5000),
      200,
    );

    document.addEventListener("mousemove", showSettingsMenu);
    return () => {
      document.removeEventListener("mousemove", showSettingsMenu);
      clearInterval(pingInterval);
    };
  }, [lastMouseMove]);

  return (
    <>
      {settingsVisable && (
        <button
          type="button"
          className="absolute top-6 right-6 text-6xl bg-black p-6 z-10000"
          onClick={openModal}
        >
          <MdSettings />
        </button>
      )}
    </>
  );
}
