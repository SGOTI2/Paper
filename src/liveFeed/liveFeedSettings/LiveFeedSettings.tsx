import { Dialog } from "@base-ui/react/dialog";
import { type Dispatch, useEffect, useMemo, useRef } from "react";
import { MdClose } from "react-icons/md";
import LiveFeedSettingsTabs from "./LiveFeedSettingsTabs";
import type { LiveFeed } from "./liveFeedConfig";
import LiveFeedSettingsClock from "./submenus/LiveFeedSettingsClock";
import LiveFeedSettingsGeneral from "./submenus/LiveFeedSettingsGeneral";
import LiveFeedSettingsGrid from "./submenus/LiveFeedSettingsGrid";
import LiveFeedSettingsVersion from "./submenus/LiveFeedSettingsVersion";

export default function LiveFeedSettings({
  liveFeedConfig,
  setLiveFeedConfig,
  openModal,
  setOpenModal,
}: {
  liveFeedConfig: LiveFeed.Config;
  setLiveFeedConfig: Dispatch<React.SetStateAction<LiveFeed.Config>>;
  openModal: boolean;
  setOpenModal: (isOpen: boolean) => void;
}) {
  const tabs = useMemo(
    () => [
      {
        name: "General",
        content: (
          <LiveFeedSettingsGeneral
            currentConfig={liveFeedConfig}
            setNewConfig={(newConfig: LiveFeed.Config) => {
              setLiveFeedConfig((draft) => {
                return { ...draft, ...newConfig };
              });
            }}
          />
        ),
      },
      {
        name: "Clock",
        content: (
          <LiveFeedSettingsClock
            currentConfig={liveFeedConfig.clock}
            setNewConfig={(newConfig: LiveFeed.Clock.Config) => {
              setLiveFeedConfig((draft) => {
                return { ...draft, clock: newConfig };
              });
            }}
          />
        ),
      },
      {
        name: "Version",
        content: (
          <LiveFeedSettingsVersion
            currentConfig={liveFeedConfig.version}
            setNewConfig={(newConfig: LiveFeed.Version.Config) => {
              setLiveFeedConfig((draft) => {
                return { ...draft, version: newConfig };
              });
            }}
          />
        ),
      },
      {
        name: "Grid",
        content: (
          <LiveFeedSettingsGrid
            currentConfig={liveFeedConfig.grid}
            setNewConfig={(newConfig: LiveFeed.Grid.Config) => {
              setLiveFeedConfig((draft) => {
                return { ...draft, grid: newConfig };
              });
            }}
          />
        ),
      },
    ],
    [setLiveFeedConfig, liveFeedConfig],
  );

  const ref = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    if (openModal) {
      ref.current?.showModal();
    } else {
      ref.current?.close();
    }
  }, [openModal]);

  return (
    <Dialog.Root open={openModal} onOpenChange={setOpenModal}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 min-h-dvh bg-black opacity-50 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 supports-[-webkit-touch-callout:none]:absolute" />
        <Dialog.Popup className="text-white bg-gray-900 p-6 border border-gray-700 rounded absolute top-1/2 left-1/2 -translate-1/2 w-[80dvw] h-[80dvh] z-2 flex flex-col transition-[scale,opacity] duration-150 ease-out data-ending-style:scale-[0.90] data-ending-style:opacity-0 data-starting-style:scale-[0.90] data-starting-style:opacity-0">
          <div className="flex items-center justify-between gap-6 mb-6">
            <Dialog.Title className="text-3xl font-bold">
              Live Feed Settings
            </Dialog.Title>
            <Dialog.Close
              type="button"
              onClick={() => setOpenModal(false)}
              className="border border-gray-500 rounded-full p-2 text-xl"
            >
              <MdClose />
            </Dialog.Close>
          </div>
          <LiveFeedSettingsTabs tabs={tabs} />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
