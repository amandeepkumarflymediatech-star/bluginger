"use client";

import { useEffect, useState } from "react";
import { Eye } from "lucide-react";

export function BlogViewTracker({
  slug,
  initialViews,
}: {
  slug: string;
  initialViews: number;
}) {
  const [views, setViews] = useState(initialViews);

  useEffect(() => {
    fetch(`/api/blogs/${encodeURIComponent(slug)}/view`, {
      method: "POST",
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d && typeof d.view_count === "number") {
          setViews(d.view_count);
        }
      })
      .catch(() => {});
  }, [slug]);

  return (
    <span className="inline-flex items-center gap-1.5">
      <Eye className="h-4 w-4 text-[#F6A704]" />
      {views.toLocaleString()} views
    </span>
  );
}
