"use client";
import { useEffect, useRef, useState } from "react";
import { BrowserQRCodeReader } from "@zxing/browser";
import { auth } from "@/lib/firebaseClient";

export default function ScanPage() {
  const videoRef = useRef(null);
  const controlsRef = useRef(null);
  const [feedback, setFeedback] = useState(null);
  const [scanning, setScanning] = useState(true);
  const lastScannedRef = useRef("");

  const markAttendance = async (uid) => {
    try {
      const user = auth.currentUser;
      if (!user) {
        setFeedback({ type: "error", message: "Not authenticated" });
        return;
      }

      const token = await user.getIdToken();
      const res = await fetch("/api/admin/mark-attendance", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ uid }),
      });

      const data = await res.json();

      if (data.success) {
        setFeedback({
          type: "success",
          message: data.message,
          userName: data.userName,
          email: data.email,
          markedDay: data.markedDay,
        });
      } else {
        setFeedback({ type: "error", message: data.message });
      }

      // Clear feedback after 3 seconds and resume scanning
      setTimeout(() => {
        setFeedback(null);
        lastScannedRef.current = "";
      }, 3000);
    } catch (error) {
      console.error("Error marking attendance:", error);
      setFeedback({ type: "error", message: "Error marking attendance" });
      setTimeout(() => {
        setFeedback(null);
        lastScannedRef.current = "";
      }, 3000);
    }
  };

  useEffect(() => {
    let codeReader = null;

    const startScanner = async () => {
      try {
        // Request camera permission first
        // await navigator.mediaDevices.getUserMedia({ video: true });

        codeReader = new BrowserQRCodeReader();

        const devices = await BrowserQRCodeReader.listVideoInputDevices();
        if (!devices || devices.length === 0) {
          setFeedback({ type: "error", message: "No camera devices found!" });
          setScanning(false);
          return;
        }

        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
  navigator.userAgent
);

// On mobile: usually the *last* device is the back camera
const selectedDeviceId = isMobile
  ? devices[devices.length - 1].deviceId
  : devices[0].deviceId;


        controlsRef.current = await codeReader.decodeFromVideoDevice(
          selectedDeviceId,
          videoRef.current,
          (result, error) => {
            if (result) {
              const scannedUrl = result.getText();
              console.log("Scanned QR:", scannedUrl);

              // Prevent duplicate scans
              if (scannedUrl === lastScannedRef.current) {
                return;
              }
              lastScannedRef.current = scannedUrl;

              // Extract UID from URL (format: domain/verify-ticket/<uid>)
              const match = scannedUrl.match(/verify-ticket\/([^\/\?]+)/);
              if (match && match[1]) {
                const uid = match[1];
                markAttendance(uid);
              } else {
                setFeedback({ type: "error", message: "Invalid QR code format" });
                setTimeout(() => {
                  setFeedback(null);
                  lastScannedRef.current = "";
                }, 3000);
              }
            }
            if (error && error.name !== "NotFoundException") {
              console.error("Decode error:", error);
            }
          }
        );
        setScanning(true);
      } catch (err) {
        console.error("Error starting QR scanner:", err);
        let errorMessage = "Error starting scanner";

        if (err.name === "NotAllowedError") {
          errorMessage = "Camera permission denied. Please allow camera access.";
        } else if (err.name === "NotFoundError") {
          errorMessage = "No camera found on this device.";
        } else if (err.name === "NotReadableError") {
          errorMessage = "Camera is already in use by another application.";
        }

        setFeedback({ type: "error", message: errorMessage });
        setScanning(false);
      }
    };

    startScanner();

    return () => {
      try {
        if (controlsRef.current) {
          controlsRef.current.stop();
        }
        if (codeReader) {
          codeReader.reset();
        }
        if (videoRef.current?.srcObject) {
          const tracks = videoRef.current.srcObject.getTracks();
          tracks.forEach((track) => track.stop());
        }
      } catch (err) {
        console.error("Cleanup error:", err);
      }
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 to-black p-4">
      <div className="max-w-2xl w-full">
        <h1 className="text-3xl font-bold text-white mb-6 text-center">
          QR Code Scanner
        </h1>

        {/* Video Feed */}
        <div className="relative mb-6">
          <video
            ref={videoRef}
            className="w-full max-w-md mx-auto rounded-lg border-4 border-blue-500 shadow-lg"
          />
          <div className="absolute inset-0 border-2 border-blue-400 rounded-lg pointer-events-none animate-pulse"></div>
        </div>

        {/* Feedback Display */}
        {feedback && (
          <div
            className={`p-6 rounded-lg border-2 mb-4 animate-fade-in ${feedback.type === "success"
                ? "bg-green-900/50 border-green-500 text-green-200"
                : "bg-red-900/50 border-red-500 text-red-200"
              }`}
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl">
                {feedback.type === "success" ? "✓" : "✗"}
              </span>
              <h2 className="text-xl font-bold">
                {feedback.type === "success" ? "Success!" : "Error"}
              </h2>
            </div>
            <p className="text-lg mb-2">{feedback.message}</p>
            {feedback.userName && (
              <div className="mt-3 pt-3 border-t border-green-400/30">
                <p className="font-semibold">Name: {feedback.userName}</p>
                {feedback.email && <p className="text-sm">Email: {feedback.email}</p>}
              </div>
            )}
          </div>
        )}

        {/* Instructions */}
        <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
          <h3 className="text-white font-semibold mb-2">Instructions:</h3>
          <ul className="text-gray-300 text-sm space-y-1">
            <li>• Point camera at the QR code on the ticket</li>
            <li>• Attendance will be marked automatically</li>
            <li>• Wait for confirmation before scanning next ticket</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
