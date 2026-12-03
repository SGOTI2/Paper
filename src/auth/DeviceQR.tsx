import bwipjs from "@bwip-js/browser"; // Platform-specific package import
import CryptoJS from "crypto-js";
import { useContext } from "react";
import { AuthContext } from "./AuthWrapper";
import AESPassword from "./aesPassword";
import { fingerprint } from "./Fingerprinting";

export default function DeviceQR() {
  const auth = useContext(AuthContext);
  return (
    <>
      <p className="text-black pb-2">
        {`${AESPassword.slice(-6, -3)} ${AESPassword.slice(-3)}`}
      </p>
      <canvas
        ref={(canvas) => {
          if (!canvas) {
            return;
          }

          bwipjs.toCanvas(canvas, {
            bcid: "pdf417",
            text: CryptoJS.AES.encrypt(
              `${auth.user?.uid}&&${fingerprint}&&${auth.user?.displayName}`,
              AESPassword,
            ).toString(),
            scale: 3,
            height: 20,
            includetext: true,
            textxalign: "center",
          });
        }}
      />
    </>
  );
}
