"use client";

import { useEffect, useRef, useState } from "react";
import { FolderOpen, Upload, X } from "lucide-react";

export function ImageUploadField({
  label,
  value,
  onChange,
  placeholder = "/uploads/... or /media/...",
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  placeholder?: string;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [previewFailed, setPreviewFailed] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [libraryLoading, setLibraryLoading] = useState(false);
  const [libraryImages, setLibraryImages] = useState<string[]>([]);

  useEffect(() => {
    setPreviewFailed(false);
  }, [value]);

  async function handleFileChange(file: File | undefined) {
    if (!file) return;
    setError("");
    setPreviewFailed(false);
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const rawText = await res.text();
      let data: { url?: string; error?: string | { message?: string } } = {};
      try {
        data = rawText ? JSON.parse(rawText) : {};
      } catch {
        data = {};
      }

      if (!res.ok) {
        const msg =
          typeof data.error === "string"
            ? data.error
            : data.error?.message ||
              (res.status === 413
                ? "Image is too large for the server upload limit."
                : `Upload failed (HTTP ${res.status}).`);
        setError(msg);
      } else if (data.url) {
        onChange(data.url);
      } else {
        setError("Upload succeeded without an image URL.");
      }
    } catch {
      setError("Network error during upload.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  async function openLibrary() {
    setPickerOpen(true);
    setLibraryLoading(true);
    try {
      const res = await fetch("/api/admin/upload", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setLibraryImages(data.images || []);
      }
    } catch {
      // Ignore fetch errors; modal shows empty state
    } finally {
      setLibraryLoading(false);
    }
  }

  return (
    <div className="space-y-2">
      <label className="block text-xs font-medium text-slate-700">{label}</label>
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#F6A704] focus:outline-none focus:ring-1 focus:ring-[#F6A704]"
        />
        <input
          ref={inputRef}
          type="file"
          accept="image/webp,image/jpeg,image/png,image/gif,image/svg+xml"
          className="hidden"
          onChange={(e) => handleFileChange(e.target.files?.[0])}
        />
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800 transition hover:bg-[#F6A704] hover:text-slate-950 disabled:opacity-60"
        >
          <Upload className="h-3.5 w-3.5" />
          {uploading ? "Uploading..." : "Upload"}
        </button>
        <button
          type="button"
          onClick={openLibrary}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-[#F6A704] hover:text-slate-950"
        >
          <FolderOpen className="h-3.5 w-3.5" />
          Library
        </button>
      </div>

      {error && <p className="text-xs text-red-600">{error}</p>}

      {value && (
        <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-2">
          {previewFailed ? (
            <div className="flex h-12 w-16 shrink-0 items-center justify-center rounded border border-red-200 bg-red-50 text-[10px] font-medium text-red-600">
              Broken
            </div>
          ) : (
            <img
              src={value}
              alt="Preview"
              onError={() => setPreviewFailed(true)}
              className="h-12 w-16 shrink-0 rounded border border-slate-200 object-cover"
            />
          )}
          <div className="min-w-0 flex-1">
            <span className="block truncate text-[11px] text-slate-600">{value}</span>
            {previewFailed && (
              <span className="block text-[10px] text-red-600">
                Image could not be loaded at this URL.
              </span>
            )}
          </div>
        </div>
      )}

      {pickerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="flex max-h-[80vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
              <h3 className="text-sm font-semibold text-slate-900">
                Select Image from Media Library
              </h3>
              <button
                type="button"
                onClick={() => setPickerOpen(false)}
                className="rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 overflow-y-auto p-4 sm:grid-cols-3 md:grid-cols-4">
              {libraryLoading ? (
                <p className="col-span-full py-8 text-center text-xs text-slate-500">
                  Loading media library...
                </p>
              ) : libraryImages.length === 0 ? (
                <p className="col-span-full py-8 text-center text-xs text-slate-500">
                  No images found yet. Upload an image to get started.
                </p>
              ) : (
                libraryImages.map((imgUrl) => (
                  <button
                    key={imgUrl}
                    type="button"
                    onClick={() => {
                      onChange(imgUrl);
                      setPickerOpen(false);
                    }}
                    className="group overflow-hidden rounded-lg border border-slate-200 bg-slate-50 text-left transition hover:border-[#F6A704]"
                  >
                    <img
                      src={imgUrl}
                      alt={imgUrl}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <div className="truncate px-2 py-1 text-[10px] text-slate-600 group-hover:text-amber-700">
                      {imgUrl.split("/").pop()}
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
