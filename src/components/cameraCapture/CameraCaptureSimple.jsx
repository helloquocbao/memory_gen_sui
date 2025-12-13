"use client";
import { useRef } from "react";
import toast from "react-hot-toast";

export default function CameraCaptureSimple({ onCapture }) {
  const fileInputRef = useRef(null);

  const handleCapture = (e) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      onCapture(file);
    } else if (file) {
      toast.error("⚠️ Please select a valid image file!");
    }
  };

  return (
    <div className="flex flex-col items-center gap-3 w-full px-4">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleCapture}
        className="hidden"
      />

      <a
        onClick={() => fileInputRef.current?.click()}
        className="bg-accent shadow-accent-volume hover:bg-accent-dark inline-block rounded-full py-3 px-8 text-center font-semibold text-white transition-all cursor-pointer"
      >
        🎥 Check in
      </a>

      <p className="text-sm text-gray-400 text-center">
        Click to open camera and take a photo
      </p>
    </div>
  );
}
