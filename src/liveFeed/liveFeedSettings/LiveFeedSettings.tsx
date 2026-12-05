import { type Dispatch, useEffect, useRef } from "react";
import { MdClose } from "react-icons/md";
import LiveFeedSettingsTabs from "./LiveFeedSettingsTabs";

const tabs = [
  {
    name: "General",
    content: <p>No content yet</p>,
  },
  {
    name: "Clock",
    content: (
      <LiveFeedSettingsTabs
        tabs={[
          {
            name: "General",
            content: <p>General Clock Settings</p>,
          },
          {
            name: "Date",
            content: <p>Date Clock Settings</p>,
          },
          {
            name: "Time",
            content: <p>Time Clock Settings</p>,
          },
        ]}
      />
    ),
  },
];

export default function LiveFeedSettings({
  liveFeedConfig,
  setLiveFeedConfig,
  openModal,
  closeModal,
}: {
  liveFeedConfig: LiveFeed.Config;
  setLiveFeedConfig: Dispatch<LiveFeed.Config>;
  openModal: boolean;
  closeModal: () => void;
}) {
  const ref = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    if (openModal) {
      ref.current?.showModal();
    } else {
      ref.current?.close();
    }
  }, [openModal]);

  return (
    <dialog
      ref={ref}
      onCancel={closeModal}
      className="text-white bg-gray-900 p-6 border border-gray-700 rounded top-1/2 left-1/2 -translate-1/2 w-lg"
    >
      <div className="flex items-center justify-between gap-6 mb-6">
        <h1 className="text-3xl font-bold">Live Feed Settings</h1>
        <button
          type="button"
          onClick={closeModal}
          className="border border-gray-500 rounded-full p-2 text-xl"
        >
          <MdClose />
        </button>
      </div>
      <LiveFeedSettingsTabs tabs={tabs} />
    </dialog>
  );
}
