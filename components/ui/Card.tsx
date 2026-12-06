export function Card({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded border border-rule bg-white p-6">
      {eyebrow && <div className="eyebrow mb-4">{eyebrow}</div>}
      {title && <h3 className="mb-4">{title}</h3>}
      <div>{children}</div>
    </div>
  );
}
