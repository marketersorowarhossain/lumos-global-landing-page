/** Simple brand-neutral social icons (line style, matching the rest of the icon set). */
export function SocialIcon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  const common = { className, fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, viewBox: "0 0 24 24", "aria-hidden": true };
  switch (name) {
    case "Facebook":
      return <svg {...common}><path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V9H7v3.5h2V21h3.5v-8.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z" /></svg>;
    case "Instagram":
      return <svg {...common}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></svg>;
    case "LinkedIn":
      return <svg {...common}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10.5V16M8 7.5v.01M12 16v-5.5M12 13a2.5 2.5 0 0 1 5 0v3" /></svg>;
    case "YouTube":
      return <svg {...common}><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="m10.5 9.5 4 2.5-4 2.5z" fill="currentColor" /></svg>;
    case "WhatsApp":
      return <svg {...common}><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" /><path d="M9.5 9.5c.3 1.6 1.4 3.2 3 4.2l1.3-1 1.7.8-.4 1.6c-3 .2-6.6-3.4-6.4-6.4l1.6-.4.8 1.7z" /></svg>;
    default:
      return null;
  }
}
