"use client";

import { useState } from "react";
import { entry } from "@/lib/content/entry";

/**
 * The visa English-score table. A toggle highlights one column so students can read across easily.
 * Desktop: full table. Mobile: one card per test showing the chosen column.
 */
export function EnglishScores() {
  const { columns, rows, notAvailable } = entry.english;
  const [col, setCol] = useState(0);

  return (
    <div className="mt-8">
      <div role="radiogroup" aria-label="Show minimum scores for" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
        {columns.map((c, i) => (
          <button
            key={c.id}
            type="button"
            role="radio"
            aria-checked={col === i}
            onClick={() => setCol(i)}
            className={`shrink-0 rounded-full px-4 py-2 font-display text-[0.85rem] font-semibold transition ${
              col === i ? "bg-amber text-ink shadow-[0_8px_24px_-10px_rgba(255,193,7,0.9)]" : "bg-white/10 text-white/75 hover:bg-white/15 hover:text-white"
            }`}
          >
            {c.short}
          </button>
        ))}
      </div>
      <p className="mt-3 text-[0.88rem] text-white/60" aria-live="polite">
        Showing: {columns[col].label}
      </p>

      {/* Desktop table */}
      <div className="mt-6 hidden overflow-hidden rounded-3xl border border-white/10 md:block">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">Student visa minimum English test scores under LIN 25/090</caption>
          <thead>
            <tr className="bg-white/[0.04]">
              <th scope="col" className="px-6 py-4 font-display text-[0.85rem] font-semibold text-white/70">Accepted test</th>
              {columns.map((c, i) => (
                <th
                  key={c.id}
                  scope="col"
                  className={`px-6 py-4 align-bottom font-display text-[0.82rem] font-semibold leading-snug transition-colors ${col === i ? "bg-amber text-ink" : "text-white/70"}`}
                >
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.test} className="border-t border-white/[0.07] transition-colors hover:bg-white/[0.03]">
                <th scope="row" className="px-6 py-4 font-display text-[0.95rem] font-semibold text-white">{r.test}</th>
                {r.scores.map((s, i) => (
                  <td
                    key={i}
                    className={`px-6 py-4 transition-colors ${col === i ? "bg-amber/[0.12] font-display text-[1.15rem] font-bold text-amber" : "text-white/70"} ${s === null ? "!text-[0.85rem] !font-normal italic" : ""}`}
                  >
                    {s ?? notAvailable}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <ul className="mt-6 grid grid-cols-2 gap-3 md:hidden">
        {rows.map((r) => {
          const s = r.scores[col];
          return (
            <li key={r.test} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <p className="text-[0.8rem] leading-snug text-white/70">{r.test}</p>
              <p className={`mt-2 font-display ${s === null ? "text-[0.8rem] italic text-white/60" : "text-2xl font-bold text-amber"}`}>{s ?? notAvailable}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
