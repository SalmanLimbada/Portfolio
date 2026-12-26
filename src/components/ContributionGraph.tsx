export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

const LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-slate-400/10",
  1: "bg-sky-400/25",
  2: "bg-sky-400/45",
  3: "bg-sky-400/70",
  4: "bg-sky-300",
};

export default function ContributionGraph({
  days,
  total,
}: {
  days: ContributionDay[];
  total: number;
}) {
  if (!days.length) {
    return (
      <div className="rounded-lg border border-slate-800/80 bg-slate-900/35 px-4 py-5 text-xs font-mono text-slate-500">
        GitHub activity is temporarily unavailable.{" "}
        <a
          href="https://github.com/SalmanLimbada"
          target="_blank"
          rel="noreferrer"
          className="text-sky-400 hover:text-sky-300 underline underline-offset-4"
        >
          View on GitHub ↗
        </a>
      </div>
    );
  }

  // Group into 7-day columns (weeks)
  const weeks: ContributionDay[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  return (
    <div>
      <div className="flex gap-[4px] overflow-x-auto pb-2">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-[4px] shrink-0">
            {week.map((day) => (
              <div
                key={day.date}
                title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`}
                className={`w-[10px] h-[10px] rounded-[2px] transition-transform duration-100 hover:scale-125 hover:outline hover:outline-1 hover:outline-sky-100 ${LEVEL_COLORS[day.level]}`}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between text-xs font-mono text-slate-500">
        <span>{total.toLocaleString()} contributions in the last year</span>
        <div className="flex items-center gap-1.5">
          <span>Less</span>
          {([0, 1, 2, 3, 4] as const).map((lvl) => (
            <span
              key={lvl}
              className={`w-[9px] h-[9px] rounded-[2px] ${LEVEL_COLORS[lvl]}`}
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
