"use client";

import { useId, useState } from "react";
import { costs } from "@/lib/content/costs";

const aud = (n: number) => `AUD ${n.toLocaleString("en-AU", { maximumFractionDigits: 0 })}`;
const bdt = (n: number) => `BDT ${Math.round(n).toLocaleString("en-IN")}`; // lakh/crore grouping, as used in Bangladesh
const toNumber = (v: string) => {
  const n = Number(v.replace(/,/g, ""));
  return Number.isFinite(n) && n > 0 ? n : null;
};

/**
 * The "AUD to taka" table from the content document, made interactive.
 * Visitors enter their own bank's rate, so the page never shows an out-of-date exchange rate.
 */
export function BudgetCalculator() {
  const { rows } = costs.taka;
  const uid = useId();
  const [rate, setRate] = useState("");
  const [buffer, setBuffer] = useState("");
  const [values, setValues] = useState<Record<string, string>>({});

  const r = toNumber(rate);
  const lines = rows.map((row) => ({ ...row, amount: row.aud ?? toNumber(values[row.id] ?? "") }));
  const subtotal = lines.reduce((sum, l) => sum + (l.amount ?? 0), 0);
  const bufferPct = Math.min(toNumber(buffer) ?? 0, 100);
  const total = subtotal * (1 + bufferPct / 100);

  const input = "w-full rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 font-display text-white placeholder:text-white/35 focus:border-amber focus:outline-none focus:ring-2 focus:ring-amber/40";

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-rate`} className="text-[0.85rem] font-medium text-white/80">
            Your bank&apos;s rate: BDT for AUD 1
          </label>
          <input id={`${uid}-rate`} inputMode="decimal" value={rate} onChange={(e) => setRate(e.target.value)} placeholder="Enter today's rate" className={`${input} mt-2`} />
        </div>
        <div>
          <label htmlFor={`${uid}-buffer`} className="text-[0.85rem] font-medium text-white/80">
            Buffer for rate movement & bank charges (%)
          </label>
          <input id={`${uid}-buffer`} inputMode="decimal" value={buffer} onChange={(e) => setBuffer(e.target.value)} placeholder="Optional" className={`${input} mt-2`} />
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
        <table className="w-full text-left text-[0.92rem]">
          <caption className="sr-only">Budget lines converted from Australian dollars to Bangladeshi taka</caption>
          <thead className="bg-white/[0.04] font-display text-[0.8rem] text-white/60">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold sm:px-5">Budget line</th>
              <th scope="col" className="px-4 py-3 font-semibold sm:px-5">AUD</th>
              <th scope="col" className="hidden px-5 py-3 font-semibold sm:table-cell">BDT, at AUD 1 = BDT {r ?? "[rate]"}</th>
            </tr>
          </thead>
          <tbody>
            {lines.map((l) => (
              <tr key={l.id} className="border-t border-white/[0.07] align-top">
                <th scope="row" className="px-4 py-3.5 font-medium text-white sm:px-5">
                  {l.line}
                  {l.hint && <span className="block text-[0.8rem] font-normal text-white/50" aria-hidden>{l.hint}</span>}
                  {/* BDT shown under the line on small screens */}
                  <span className="mt-1 block text-[0.82rem] font-normal text-amber sm:hidden">
                    {r && l.amount ? bdt(l.amount * r) : ""}
                  </span>
                </th>
                <td className="px-4 py-2.5 sm:px-5">
                  {l.aud !== null ? (
                    <span className="inline-block py-1 font-display text-white">{l.aud.toLocaleString("en-AU")}</span>
                  ) : (
                    <>
                      <label htmlFor={`${uid}-${l.id}`} className="sr-only">{l.line} in AUD ({l.hint})</label>
                      <input
                        id={`${uid}-${l.id}`}
                        inputMode="decimal"
                        value={values[l.id] ?? ""}
                        onChange={(e) => setValues((v) => ({ ...v, [l.id]: e.target.value }))}
                        placeholder="AUD"
                        className={`${input} !py-1.5 text-[0.88rem]`}
                      />
                    </>
                  )}
                </td>
                <td className="hidden px-5 py-3.5 font-display text-white/80 sm:table-cell">
                  {r && l.amount ? bdt(l.amount * r) : <span className="text-white/40">{l.aud !== null ? `${l.aud.toLocaleString("en-AU")} × rate` : "AUD amount × rate"}</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-5 flex flex-col gap-2 rounded-2xl bg-amber p-5 text-ink sm:flex-row sm:items-center sm:justify-between" aria-live="polite">
        <p className="font-display text-[0.9rem] font-semibold">
          Estimated first-year total{bufferPct ? ` (incl. ${bufferPct}% buffer)` : ""}
        </p>
        <p className="font-display text-[1.25rem] font-bold">
          {aud(total)}
          {r ? <span className="ml-2 text-[1rem] font-semibold text-ink/75">≈ {bdt(total * r)}</span> : null}
        </p>
      </div>
      <p className="mt-3 text-[0.82rem] text-white/50">Exchange rate used: the rate you enter above. This table shows the method; it is not a quote.</p>
    </div>
  );
}
