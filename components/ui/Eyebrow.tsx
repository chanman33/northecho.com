export function Eyebrow({
  children,
}: {
  children: React.ReactNode;
  tone?: "accent" | "dim";
}) {
  return <span className="eyebrow">{children}</span>;
}
