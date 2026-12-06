export function PhaseTimeline({
  phases,
}: {
  phases: { number: string; period: string; title: string; items: string[] }[];
}) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {phases.map((p) => (
        <div key={p.number} className="rounded border border-rule bg-white p-6">
          <div className="eyebrow mb-4">
            Phase {p.number} · {p.period}
          </div>
          <h3 className="mb-4">{p.title}</h3>
          <ul className="space-y-2">
            {p.items.map((item) => (
              <li key={item} className="flex gap-4">
                <span aria-hidden="true" className="mt-[0.65em] h-px w-4 shrink-0 bg-harbor" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
