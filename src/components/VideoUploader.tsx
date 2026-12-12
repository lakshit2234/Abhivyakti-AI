import { useCallback, useRef, useState } from "react";

const ACCEPTED_TYPES = ["video/mp4", "video/webm", "video/quicktime"];
const MAX_SIZE_MB = 200;

interface Props {
  file: File | null;
  onFileSelected: (file: File | null) => void;
}

function formatSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function VideoUploader({ file, onFileSelected }: Props) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const validateAndSet = useCallback((candidate: File | null) => {
    setError(null);
    if (!candidate) {
      onFileSelected(null);
      setPreviewUrl(null);
      return;
    }
    const looksRight = ACCEPTED_TYPES.includes(candidate.type) || /\.(mp4|webm|mov)$/i.test(candidate.name);
    if (!looksRight) {
      setError("Unsupported file type. Please choose an MP4, WebM or MOV video.");
      return;
    }
    if (candidate.size > MAX_SIZE_MB * 1024 * 1024) {
      setError(`That file is larger than ${MAX_SIZE_MB} MB. Please choose a shorter clip.`);
      return;
    }
    onFileSelected(candidate);
    setPreviewUrl(URL.createObjectURL(candidate));
  }, [onFileSelected]);

  if (!file) {
    return (
      <div>
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            validateAndSet(e.dataTransfer.files?.[0] ?? null);
          }}
          className={`flex flex-col items-center gap-3 rounded-2xl border-2 border-dashed p-8 text-center transition-colors ${
            isDragging ? "border-ink-900 bg-ink-900/5" : "border-ink-900/25 bg-surface"
          }`}
        >
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true" className="text-ink-700">
            <rect x="6" y="10" width="28" height="22" rx="3" stroke="currentColor" strokeWidth="1.8" />
            <path d="M20 16v10M15 21l5-5 5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <p className="text-base font-semibold text-ink-950">Drag and drop a sign language video</p>
          <p className="text-sm text-ink-800/80">MP4, WebM or MOV, up to {MAX_SIZE_MB} MB</p>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="mt-1 rounded-xl bg-ink-900 px-5 py-2.5 text-sm font-semibold text-sand-50 hover:bg-ink-800"
          >
            Browse files
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov"
            className="sr-only"
            onChange={(e) => validateAndSet(e.target.files?.[0] ?? null)}
          />
        </div>
        {error && (
          <p role="alert" className="mt-2 text-sm font-medium text-danger-500">
            {error}
          </p>
        )}
        <p className="mt-2 text-xs text-ink-800/70">
          For best results, the video should clearly show the signer's face, hands and upper body.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-ink-900/10 bg-surface p-4">
      <div className="overflow-hidden rounded-xl bg-night">
        {previewUrl && (
          <video src={previewUrl} controls className="aspect-video w-full object-contain" aria-label="Selected video preview" />
        )}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-ink-950">{file.name}</p>
          <p className="text-xs text-ink-800/70">{formatSize(file.size)}</p>
        </div>
        <button
          type="button"
          onClick={() => validateAndSet(null)}
          className="rounded-lg border border-ink-900/20 px-3 py-1.5 text-sm font-semibold text-ink-900 hover:bg-ink-900/5"
        >
          Remove / replace
        </button>
      </div>
    </div>
  );
}
