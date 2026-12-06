export function Wordmark({ tone = "harbor" }: { tone?: "harbor" | "paper" }) {
  return (
    <span
      className={`font-serif text-xl font-bold leading-none ${
        tone === "paper" ? "text-paper" : "text-harbor"
      }`}
    >
      North Echo
    </span>
  );
}
