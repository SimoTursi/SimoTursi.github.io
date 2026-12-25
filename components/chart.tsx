import type { Chart as ChartData } from "@/content/types";
import { ui } from "@/content/ui";
import { formatNumber, type Locale } from "@/lib/i18n";

type Bar = { from: number; to: number; label: string; color: string };

function rowsOf(chart: ChartData, locale: Locale): { label: string; bars: Bar[] }[] {
  const format = (n: number) => formatNumber(n, locale, chart.decimals);
  if (chart.kind === "paired") {
    return chart.rows.map(({ label, values }) => ({
      label,
      bars: values.map((value, i) => ({
        from: 0,
        to: value,
        label: format(value) + chart.unit,
        color: i === 0 ? "bg-accent-soft" : "bg-accent",
      })),
    }));
  }
  return chart.rows.map((row) => {
    const color = row.highlight ? "bg-accent" : "bg-accent-soft";
    return {
      label: row.label,
      bars: [
        "value" in row
          ? { from: 0, to: row.value, label: format(row.value), color }
          : { from: row.from, to: row.to, label: ui[locale].range(format(row.from), format(row.to)), color },
      ],
    };
  });
}

/** Horizontal bar chart in plain HTML. Every value is printed, so nothing depends on colour or hover. */
export function Chart({ locale, chart }: { locale: Locale; chart: ChartData }) {
  const percent = (n: number) => `${(n / chart.max) * 100}%`;

  return (
    <figure data-reveal className="w-full rounded border border-border bg-surface p-5 sm:p-6">
      <figcaption className="text-sm font-semibold">{chart.title}</figcaption>
      {chart.kind === "paired" && (
        <ul className="mt-3 flex gap-5 text-xs text-muted">
          {chart.series.map((name, i) => (
            <li key={name} className="flex items-center gap-2">
              <span aria-hidden className={`size-2.5 ${i === 0 ? "bg-accent-soft" : "bg-accent"}`} />
              {name}
            </li>
          ))}
        </ul>
      )}
      <div className="relative mt-5">
        <div aria-hidden className="absolute inset-0">
          {chart.ticks.map((tick) => (
            <span key={tick} className="absolute inset-y-0 w-px bg-border/70" style={{ left: percent(tick) }} />
          ))}
        </div>
        <ul className="relative grid gap-4 py-1">
          {rowsOf(chart, locale).map((row) => (
            <li key={row.label}>
              <p className="mb-1.5 text-[13px] leading-5">
                <span className="bg-surface pr-1.5">{row.label}</span>
              </p>
              <div className="grid gap-0.5">
                {row.bars.map((bar, i) => {
                  // Near the right edge there is no room after the bar: print inside it, or before a short range.
                  const nearEdge = bar.to / chart.max > 0.7;
                  const inside = nearEdge && (bar.to - bar.from) / chart.max > 0.4;
                  const before = nearEdge && !inside;
                  return (
                    <div key={i} className="relative h-5">
                      <span
                        aria-hidden
                        className={`bar-fill absolute inset-y-0 rounded-r-[4px] ${bar.color}`}
                        style={{ left: percent(bar.from), width: percent(bar.to - bar.from) }}
                      />
                      <span
                        className={`absolute top-0 whitespace-nowrap font-mono text-xs leading-5 tabular-nums ${
                          inside ? `px-2 ${bar.color === "bg-accent" ? "text-white" : ""}` : "mx-1 bg-surface px-1"
                        }`}
                        style={
                          inside
                            ? { right: percent(chart.max - bar.to) }
                            : before
                              ? { right: percent(chart.max - bar.from) }
                              : { left: percent(bar.to) }
                        }
                      >
                        {chart.kind === "paired" && <span className="sr-only">{chart.series[i]}: </span>}
                        {bar.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div aria-hidden className="relative mt-1 h-4 font-mono text-[11px] tabular-nums text-muted">
        {chart.ticks.map((tick, i) => (
          <span
            key={tick}
            className={`absolute ${i === 0 ? "" : tick === chart.max ? "-translate-x-full" : "-translate-x-1/2"}`}
            style={{ left: percent(tick) }}
          >
            {formatNumber(tick, locale)}
          </span>
        ))}
      </div>
      <p className="mt-1 text-center font-mono text-[11px] text-muted">{chart.axisLabel}</p>
      <p className="mt-4 border-t border-border pt-3 text-[13px] leading-relaxed text-muted">{chart.caption}</p>
    </figure>
  );
}
