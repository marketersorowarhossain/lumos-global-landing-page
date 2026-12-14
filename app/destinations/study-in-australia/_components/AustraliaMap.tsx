import { cities } from "@/lib/content/cities";

const AUSTRALIA =
  "M12.0 161.0L16.0 145.0L20.0 118.0L47.0 106.0L66.0 103.0L90.0 95.0L102.0 80.0L116.0 69.0L122.0 63.0L130.0 45.0L148.0 38.0L161.0 50.0L165.0 48.0L175.0 49.0L180.0 32.0L188.0 24.0L205.0 13.0L220.0 20.0L240.0 20.0L248.0 23.0L239.0 35.0L235.0 50.0L255.0 62.0L275.0 75.0L288.0 74.0L296.0 50.0L295.0 25.0L305.0 7.0L315.0 40.0L333.0 55.0L340.0 80.0L360.0 100.0L370.0 110.0L388.0 126.0L390.0 135.0L410.0 155.0L416.0 186.0L410.0 210.0L402.0 225.0L395.0 235.0L382.0 258.0L379.0 275.0L362.0 278.0L344.0 291.0L335.0 285.0L329.0 282.0L315.0 288.0L290.0 282.0L277.0 272.0L273.0 256.0L261.0 256.0L265.0 249.0L258.0 228.0L255.0 240.0L250.0 252.0L248.0 240.0L258.0 225.0L240.0 248.0L235.0 248.0L222.0 229.0L195.0 215.0L160.0 217.0L120.0 229.0L99.0 239.0L60.0 250.0L30.0 243.0L37.0 220.0L29.0 190.0ZM327.0 307.0L363.0 309.0L360.0 332.0L340.0 336.0L332.0 322.0Z";

const DHAKA: [number, number] = [-40, -70];

// Where each city name sits. East-coast cities are close together, so their names are
// spread out over the sea and joined to their pin by a thin line.
const LABELS: Record<string, { x: number; y: number; anchor: "start" | "end"; line?: boolean }> = {
  brisbane: { x: 430, y: 162, anchor: "start", line: true },
  "gold-coast": { x: 430, y: 184, anchor: "start", line: true },
  newcastle: { x: 424, y: 217, anchor: "start", line: true },
  sydney: { x: 424, y: 238, anchor: "start", line: true },
  wollongong: { x: 424, y: 259, anchor: "start", line: true },
  canberra: { x: 356, y: 256, anchor: "end" },
  melbourne: { x: 321, y: 296, anchor: "end" },
  hobart: { x: 365, y: 328.8, anchor: "start" },
  adelaide: { x: 255, y: 255, anchor: "end" },
  perth: { x: 50, y: 219.5, anchor: "start" },
};

/** Dotted map of Australia with routes from Dhaka to the main student cities. Decorative. */
export function AustraliaMap() {
  return (
    <svg viewBox="-70 -115 600 465" className="h-auto w-full" role="img" aria-labelledby="map-title">
      <title id="map-title">Map showing routes from Dhaka to Australia&apos;s main student cities</title>
      <defs>
        <pattern id="au-dots" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="1.9" fill="#0f172a" fillOpacity="0.2" />
        </pattern>
        <clipPath id="au-clip">
          <path d={AUSTRALIA} />
        </clipPath>
      </defs>

      <rect x="0" y="0" width="430" height="345" fill="url(#au-dots)" clipPath="url(#au-clip)" />

      {/* Routes from Dhaka */}
      {cities.items.map((c, i) => {
        const [x, y] = c.pin;
        const cx = (DHAKA[0] + x) / 2 + 76 - i * 5; // a slightly different bend each, so routes don't merge
        const cy = Math.min(DHAKA[1], y) - 40;
        return (
          <path
            key={c.slug}
            d={`M${DHAKA[0]} ${DHAKA[1]} Q${cx} ${cy} ${x} ${y}`}
            fill="none"
            stroke="#ffc107"
            strokeWidth="1.4"
            strokeDasharray="5 5"
            strokeLinecap="round"
            className="animate-dash"
            style={{ animationDelay: `${i * -0.4}s` }}
            opacity="0.9"
          />
        );
      })}

      {/* Dhaka marker */}
      <g>
        <circle cx={DHAKA[0]} cy={DHAKA[1]} r="13" fill="#0a0a0a" />
        <circle cx={DHAKA[0]} cy={DHAKA[1]} r="4.5" fill="#ffc107" />
        <text x={DHAKA[0]} y={DHAKA[1] - 22} textAnchor="middle" className="fill-ink font-display text-[19px] font-semibold sm:text-[16px]">Dhaka</text>
      </g>

      {/* City pins */}
      {cities.items.map((c) => {
        const [x, y] = c.pin;
        const l = LABELS[c.slug];
        return (
          <g key={c.slug}>
            {l.line && <line x1={x} y1={y} x2={l.x - 4} y2={l.y} stroke="#0a0a0a" strokeOpacity="0.45" strokeWidth="1" />}
            <circle cx={x} cy={y} r="4.2" fill="#0a0a0a" stroke="#ffc107" strokeWidth="2" />
            <text
              x={l.x}
              y={l.y}
              dominantBaseline="central"
              textAnchor={l.anchor}
              stroke="#faf6e8"
              strokeWidth="4"
              strokeLinejoin="round"
              paintOrder="stroke"
              className="fill-ink font-display text-[17px] font-semibold sm:text-[14px]"
            >
              {c.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
