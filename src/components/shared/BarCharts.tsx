import React, { useMemo, useState } from 'react'
import type { BarChartsProps } from '../../types/charts.types';
import {
  Bar,
  BarChart,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  createHorizontalChart,
  CartesianGrid,
} from 'recharts';

const createTyped = <T,>() =>
  createHorizontalChart<T, string, number>()({
    Bar,
    BarChart,
    XAxis,
    YAxis,
    Tooltip,
  });

const BAR_COLORS = ['#3b82f6', '#f97316', '#10b981'];

const BarCharts = <T,>({
  data,
  xAxisKey,
  areaKeys,
  height = '260px',
  minWidth,
  visibleCount,
}: BarChartsProps<T>) => {
  const Typed = useMemo(() => createTyped<T>(), []);
  const [startIndex, setStartIndex] = useState(0);

  const isWindowed = Boolean(visibleCount && data.length > visibleCount);
  const windowSize = visibleCount ?? data.length;
  const maxStart = Math.max(0, data.length - windowSize);
  const safeStart = Math.min(startIndex, maxStart);

  const visibleData = useMemo(
    () => (isWindowed ? data.slice(safeStart, safeStart + windowSize) : data),
    [data, isWindowed, safeStart, windowSize],
  );

  return (
    <div className="flex flex-col gap-3 w-full">
      <Typed.BarChart
        data={visibleData}
        responsive
        style={{
          width: '100%',
          minWidth,
          height,
        }}
        margin={{ top: 10, right: 16, left: 0, bottom: 0 }}
      >
        <CartesianGrid strokeDasharray="3 3" opacity={0.3} vertical={false} />
        <Typed.XAxis dataKey={xAxisKey} tick={{ fontSize: 11 }} />
        <Typed.YAxis width="auto" tick={{ fontSize: 11 }} />
        <Typed.Tooltip />
        <Legend />

        {areaKeys.map((area, idx) => {
          const color = BAR_COLORS[idx % BAR_COLORS.length];
          const isLast = idx === areaKeys.length - 1;
          return (
            <Typed.Bar
              key={typeof area.key === 'function' ? idx : area.key}
              dataKey={area.key}
              stackId={area.stackId}
              fill={color}
              radius={isLast ? [4, 4, 0, 0] : [0, 0, 0, 0]}
            />
          );
        })}
      </Typed.BarChart>

      {isWindowed && (
        <div className="flex items-center gap-2 px-1">
          <button
            type="button"
            className="btn btn-ghost btn-xs px-1.5"
            disabled={safeStart === 0}
            onClick={() => setStartIndex((prev) => Math.max(0, prev - 1))}
            aria-label="Previous period"
          >
            ‹
          </button>
          <input
            type="range"
            min={0}
            max={maxStart}
            value={safeStart}
            onChange={(e) => setStartIndex(Number(e.target.value))}
            className="range range-xs range-primary flex-1"
            aria-label="Scroll chart timeline"
          />
          <button
            type="button"
            className="btn btn-ghost btn-xs px-1.5"
            disabled={safeStart >= maxStart}
            onClick={() => setStartIndex((prev) => Math.min(maxStart, prev + 1))}
            aria-label="Next period"
          >
            ›
          </button>
          <span className="text-xs text-base-content/70 whitespace-nowrap tabular-nums">
            {safeStart + 1}–{safeStart + visibleData.length} / {data.length}
          </span>
        </div>
      )}
    </div>
  );
};

export default React.memo(BarCharts) as typeof BarCharts;