"use client";

import { useEffect } from "react";

export function GlobalScriptsRunner({
  html,
  slot,
}: {
  html: string;
  slot: "header" | "footer";
}) {
  useEffect(() => {
    const trimmed = html.trim();
    const attrName = `data-bg-global-${slot}`;

    // Remove previous nodes for this slot before injecting updated ones
    document
      .querySelectorAll(`[${attrName}="true"]`)
      .forEach((el) => el.remove());

    if (!trimmed) return;

    const target = slot === "header" ? document.head : document.body;
    const range = document.createRange();
    range.selectNode(target);
    const fragment = range.createContextualFragment(trimmed);

    const nodes = Array.from(fragment.children);
    for (const node of nodes) {
      node.setAttribute(attrName, "true");
    }
    target.appendChild(fragment);

    return () => {
      document
        .querySelectorAll(`[${attrName}="true"]`)
        .forEach((el) => el.remove());
    };
  }, [html, slot]);

  return null;
}
