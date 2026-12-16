"use client";

import { useState } from "react";
import { DEMO_TABS } from "@/data/menus";
import { MenuItemRow } from "@/components/MenuComponents";

export function DemoTabsView() {
  const [activeId, setActiveId] = useState(DEMO_TABS[0].id);
  const current = DEMO_TABS.find((t) => t.id === activeId) ?? DEMO_TABS[0];

  return (
    <div className="mx-auto max-w-[1140px] px-4 py-12">
      <div className="flex flex-wrap justify-center gap-2.5 border-b border-white/10 pb-6">
        {DEMO_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveId(tab.id)}
            className={`rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
              activeId === tab.id
                ? "bg-[#F6A704] text-black"
                : "border border-white/15 bg-[#111] text-neutral-200 hover:border-[#F6A704]/60 hover:text-[#F6A704]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-10 space-y-12">
        {current.categories.map((cat) => (
          <section key={cat.id}>
            <div className="flex items-baseline justify-between border-b border-[#F6A704]/30 pb-3">
              <h2 className="font-[family-name:var(--font-roboto-slab)] text-2xl font-bold text-white">
                {cat.title}
              </h2>
              <span className="text-xs text-neutral-400">
                {cat.items.length} items
              </span>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {cat.items.map((item) => (
                <MenuItemRow key={item.name} item={item} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
