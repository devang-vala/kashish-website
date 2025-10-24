"use client";
import { useEffect, useRef } from "react";
import { BrowserQRCodeReader } from "@zxing/browser";

export default function ScanPage() {
  const videoRef = useRef(null);
  const controlsRef = useRef(null);

  useEffect(() => {
    const codeReader = new BrowserQRCodeReader();

    const startScanner = async () => {
      try {
        const devices = await BrowserQRCodeReader.listVideoInputDevices();
        if (!devices.length) {
          alert("No camera devices found!");
          return;
        }

        const selectedDeviceId = devices[0].deviceId;

        // decodeFromVideoDevice returns controls with .stop()
        controlsRef.current = await codeReader.decodeFromVideoDevice(
          selectedDeviceId,
          videoRef.current,
          (result, error) => {
            if (result) {
              console.log("Scanned QR:", result.getText());
              window.location.href = result.getText();
            }
          }
        );
      } catch (err) {
        console.error("Error starting QR scanner:", err);
      }
    };

    startScanner();

    // Clean up camera on unmount
    return () => {
      if (controlsRef.current) {
        controlsRef.current.stop();
      }
      if (videoRef.current?.srcObject) {
        videoRef.current.srcObject.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-black">
      <h1 className="text-xl text-white mb-4">Scan QR Code from ticket</h1>
      <video ref={videoRef} style={{ width: "90%", maxWidth: "400px" }} />
    </div>
  );
}
