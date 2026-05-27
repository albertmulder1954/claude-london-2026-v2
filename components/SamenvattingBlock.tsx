"use client";

import { BookOpen } from "lucide-react";

interface SamenvattingBlockProps {
  tekst: string;
}

export default function SamenvattingBlock({ tekst }: SamenvattingBlockProps) {
  const blokken = tekst.split("\n\n").filter((b) => b.trim() !== "");

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6">
      <h2 className="font-bold text-slate-900 mb-5 flex items-center gap-2">
        <BookOpen className="w-4 h-4 text-emerald-500" />
        Uitgebreide samenvatting
      </h2>
      <div className="space-y-4">
        {blokken.map((blok, i) => {
          // Subkop: ## Titel
          if (blok.startsWith("## ")) {
            return (
              <h3
                key={i}
                className="text-base font-bold text-slate-900 mt-6 mb-1 pb-1 border-b border-slate-100"
              >
                {blok.slice(3)}
              </h3>
            );
          }
          // Highlight-box: > Tekst
          if (blok.startsWith("> ")) {
            return (
              <div
                key={i}
                className="bg-emerald-50 border-l-4 border-emerald-400 px-4 py-3 rounded-r-lg"
              >
                <p className="text-sm text-emerald-800 leading-relaxed italic">
                  {blok.slice(2)}
                </p>
              </div>
            );
          }
          // Bullet list: elke regel begint met "- "
          if (blok.includes("\n- ") || blok.startsWith("- ")) {
            const items = blok.split("\n").filter((r) => r.trim() !== "");
            return (
              <ul key={i} className="space-y-1.5 pl-1">
                {items.map((item, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-slate-700 leading-relaxed">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                    <span>{item.replace(/^-\s*/, "")}</span>
                  </li>
                ))}
              </ul>
            );
          }
          // Normale alinea
          return (
            <p key={i} className="text-sm text-slate-700 leading-relaxed">
              {blok}
            </p>
          );
        })}
      </div>
    </div>
  );
}
