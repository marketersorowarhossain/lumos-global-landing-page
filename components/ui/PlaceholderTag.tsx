import { isPlaceholder, type Placeholder } from "@/lib/site-config";

/** Shows a real value, or a clearly marked "To be confirmed" tag when the value is still missing. */
export function ValueOrPlaceholder({ value, dark = false }: { value: string | Placeholder; dark?: boolean }) {
  if (!isPlaceholder(value)) return <>{value}</>;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border border-dashed px-2 py-0.5 align-middle text-[0.8em] font-medium ${
        dark ? "border-amber/60 text-amber" : "border-ink/30 bg-amber-50 text-ink"
      }`}
      title="Missing information: see CONTENT_CHECKLIST.md"
    >
      To be confirmed: {value.placeholder}
    </span>
  );
}
