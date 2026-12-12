import { useEffect, useRef, useState } from "react";
import type { CameraPermissionState } from "../types/translation";

interface Props {
  active: boolean;
  onPermissionChange?: (state: CameraPermissionState) => void;
}

export function CameraPreview({ active, onPermissionChange }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [state, setState] = useState<CameraPermissionState>({ status: "idle" });

  const report = (next: CameraPermissionState) => {
    setState(next);
    onPermissionChange?.(next);
  };

  const stopTracks = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
  };

  useEffect(() => {
    let cancelled = false;

    async function start() {
      if (!navigator.mediaDevices?.getUserMedia) {
        report({
          status: "unsupported",
          message: "This browser doesn't support camera access. Try a recent version of Chrome, Edge or Safari.",
        });
        return;
      }
      report({ status: "requesting" });
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user" },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        report({ status: "granted" });
      } catch (err) {
        const name = err instanceof DOMException ? err.name : "";
        if (name === "NotAllowedError" || name === "PermissionDeniedError") {
          report({
            status: "denied",
            message: "Camera access was not allowed. Enable it in your browser's site settings and try again.",
          });
        } else if (name === "NotFoundError") {
          report({ status: "error", message: "No camera was found on this device." });
        } else {
          report({ status: "error", message: "Couldn't start the camera. Try again." });
        }
      }
    }

    if (active) {
      start();
    } else {
      stopTracks();
      report({ status: "idle" });
    }

    return () => {
      cancelled = true;
      stopTracks();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  if (!active) return null;

  return (
    <div className="relative overflow-hidden rounded-2xl bg-ink-950 shadow-inner">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="aspect-[4/3] w-full object-cover sm:aspect-video"
        aria-label="Live camera preview"
      />
      {state.status === "requesting" && (
        <div className="absolute inset-0 flex items-center justify-center bg-ink-950/80 text-sand-100">
          <p className="text-sm font-medium">Waiting for camera permission…</p>
        </div>
      )}
      {(state.status === "denied" || state.status === "error" || state.status === "unsupported") && (
        <div className="absolute inset-0 flex items-center justify-center bg-ink-950/90 p-6 text-center text-sand-100">
          <p className="max-w-xs text-sm font-medium">{state.message}</p>
        </div>
      )}
    </div>
  );
}
