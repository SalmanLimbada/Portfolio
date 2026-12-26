"use client";

import { useState } from "react";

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

const DATE_FMT = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

function formatDay(iso: string) {
  return DATE_FMT.format(new Date(`${iso}T00:00:00`));
}

export default function ContributionGraph({
  days,
  total,
}: {
  days: ContributionDay[];
  total: number;
}) {
  const [hovered, setHovered] = useState<ContributionDay | null>(null);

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

  // Align the first week to Sunday so rows match GitHub's Sun-Sat calendar
  const startDayOfWeek = new Date(`${days[0].date}T00:00:00`).getDay();
  const padded: (ContributionDay | null)[] = [
    ...Array<null>(startDayOfWeek).fill(null),
    ...days,
  ];

  const weeks: (ContributionDay | null)[][] = [];
  for (let i = 0; i < padded.length; i += 7) {
    weeks.push(padded.slice(i, i + 7));
  }

  return (
    <div>
      <div
        className="flex gap-[3px] overflow-x-auto pb-1"
        onMouseLeave={() => setHovered(null)}
      >
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-[3px] shrink-0">
            {week.map((day, di) =>
              day ? (
                <div
                  key={day.date}
                  onMouseEnter={() => setHovered(day)}
                  className={`w-[8.5px] h-[8.5px] rounded-[2px] transition-transform duration-100 hover:scale-125 hover:outline hover:outline-1 hover:outline-sky-100 ${LEVEL_COLORS[day.level]}`}
                />
              ) : (
                <div key={`pad-${wi}-${di}`} className="w-[8.5px] h-[8.5px]" />
              )
            )}
          </div>
        ))}
      </div>
      <div className="mt-2.5 flex items-center justify-between gap-2 text-xs font-mono text-slate-500">
        <span className={hovered ? "text-slate-300 transition-colors" : "transition-colors"}>
          {hovered
            ? `${hovered.count} contribution${hovered.count === 1 ? "" : "s"} on ${formatDay(hovered.date)}`
            : `${total.toLocaleString()} contributions in the last year`}
        </span>
        <div className="flex items-center gap-1.5 shrink-0">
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
