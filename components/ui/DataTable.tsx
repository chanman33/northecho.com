export function DataTable({
  columns,
  rows,
}: {
  columns: string[];
  rows: (string | number)[][];
}) {
  return (
    <div className="overflow-hidden rounded border border-rule bg-white">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-stone">
            {columns.map((c) => (
              <th key={c} className="px-6 py-4 text-left font-bold text-ink">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t border-rule">
              {row.map((cell, j) => (
                <td
                  key={j}
                  className="px-6 py-4 text-right tabular-nums text-ink first:text-left first:font-bold"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
