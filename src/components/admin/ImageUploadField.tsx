"use client";

import { useRef, useState } from "react";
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
  const [pickerOpen, setPickerOpen] = useState(false);
  const [libraryImages, setLibraryImages] = useState<string[]>([]);

  async function handleFileChange(file: File | undefined) {
    if (!file) return;
    setError("");
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Upload failed");
      } else if (data.url) {
        onChange(data.url);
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
    try {
      const res = await fetch("/api/admin/upload");
      if (res.ok) {
        const data = await res.json();
        setLibraryImages(data.images || []);
      }
    } catch {}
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
          <img
            src={value}
            alt="Preview"
            className="h-12 w-16 rounded border border-slate-200 object-cover"
          />
          <span className="truncate text-[11px] text-slate-600">{value}</span>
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
              {libraryImages.map((imgUrl) => (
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
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
