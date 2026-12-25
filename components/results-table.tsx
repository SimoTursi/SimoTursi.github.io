import type { ResultsTable as TableData } from "@/content/types";
import type { Locale } from "@/lib/i18n";

/** Scores are written with a decimal point in /content. */
const score = (cell: string, locale: Locale) => (locale === "it" ? cell.replace(/^(\d+)\.(\d+)$/, "$1,$2") : cell);

/** Scrolls sideways on small screens, with the row names kept in view. */
export function ResultsTable({ locale, table }: { locale: Locale; table: TableData }) {
  const [first, ...columns] = table.columns;
  return (
    <figure data-reveal>
      <div
        role="region"
        aria-label={table.title}
        tabIndex={0}
        className="overflow-x-auto rounded border border-border bg-surface"
      >
        <table className="w-full border-collapse text-left text-[13px]">
          <caption className="px-4 pb-3 pt-4 text-left text-sm font-semibold">{table.title}</caption>
          <thead>
            <tr className="border-y border-border font-mono text-[11px] text-muted">
              <th scope="col" className="sticky left-0 bg-surface px-4 py-2.5 font-normal">
                {first}
              </th>
              {columns.map((column) => (
                <th key={column} scope="col" className="min-w-16 px-2.5 py-2.5 text-right align-bottom font-normal">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map(({ cells: [name, ...values], highlight }) => (
              <tr
                key={name}
                className={highlight ? "bg-accent font-medium text-white" : "border-b border-border last:border-b-0"}
              >
                <th
                  scope="row"
                  className={`sticky left-0 whitespace-nowrap px-4 py-2.5 font-medium ${highlight ? "bg-accent" : "bg-surface"}`}
                >
                  {name}
                </th>
                {values.map((value, i) => (
                  <td key={columns[i]} className="px-2.5 py-2.5 text-right font-mono tabular-nums">
                    {score(value, locale)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.caption && (
        <figcaption className="mt-3 font-mono text-xs leading-relaxed text-muted">{table.caption}</figcaption>
      )}
    </figure>
  );
}
