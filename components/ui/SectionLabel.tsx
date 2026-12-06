export function SectionLabel({
  index,
  children,
}: {
  index?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="eyebrow flex items-baseline gap-2">
      {index && (
        <>
          <span>{index}</span>
          <span aria-hidden="true">·</span>
        </>
      )}
      <span>{children}</span>
    </div>
  );
}
