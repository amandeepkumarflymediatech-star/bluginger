"use client";

import dynamic from "next/dynamic";

const CKEditorInner = dynamic(() => import("./CKEditorInner"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[280px] items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-500">
      Loading CKEditor...
    </div>
  ),
});

export function CKEditorField({
  editorKey,
  value,
  onChange,
}: {
  editorKey: string;
  value: string;
  onChange: (html: string) => void;
}) {
  return <CKEditorInner key={editorKey} value={value} onChange={onChange} />;
}
