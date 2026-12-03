// Modal as a separate component
import { type ReactNode, useEffect, useRef } from "react";
import "./TabletModalBg.css";
import { MdClose } from "react-icons/md";

export default function TabletModal({
  openModal,
  closeModal,
  children,
}: {
  openModal: boolean;
  closeModal: () => void;
  children: ReactNode;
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
      className="text-white bg-gray-900 p-12 border border-gray-700 rounded-xl top-1/2 left-1/2 -translate-1/2"
    >
      {children}
      <button
        type="button"
        onClick={closeModal}
        className="absolute top-6 right-6 border border-gray-500 rounded-full p-2 text-5xl outline-blue-500 outline-offset-8 focus:outline-4"
      >
        <MdClose />
      </button>
    </dialog>
  );
}
