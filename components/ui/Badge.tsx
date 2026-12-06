type BadgeTone = "neutral" | "warn" | "confirmed";

export function Badge({
  tone = "neutral",
  children,
}: {
  tone?: BadgeTone;
  children: React.ReactNode;
}) {
  const tones: Record<BadgeTone, string> = {
    neutral: "border-rule text-slate",
    warn: "border-rule text-ink",
    confirmed: "border-harbor text-harbor",
  };
  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-1 text-caption font-bold ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
