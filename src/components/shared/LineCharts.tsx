import React, { useMemo } from 'react'
import type { LineChartsProps } from '../../types/charts.types';
import {
  Line,
  LineChart,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  createHorizontalChart,
  CartesianGrid,
} from 'recharts';

const createTyped = <T,>() =>
  createHorizontalChart<T, string, number>()({
    Line,
    LineChart,
    XAxis,
    YAxis,
    Tooltip,
  });

const LINE_COLORS = ['#3b82f6', '#f97316', '#10b981'];

const LineCharts = <T,>({
  data,
  xAxisKey,
  areaKeys,
  height = '260px',
  minWidth,
}: LineChartsProps<T>) => {
  const Typed = useMemo(() => createTyped<T>(), []);

  return (
    <div className="flex flex-col gap-3 w-full">
      <Typed.LineChart
        data={data}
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
          const color = LINE_COLORS[idx % LINE_COLORS.length];
          return (
            <Typed.Line
              key={typeof area.key === 'function' ? idx : area.key}
              type="monotone"
              dataKey={area.key}
              stroke={color}
              strokeWidth={2}
              dot={data.length <= 24}
            />
          );
        })}
      </Typed.LineChart>
    </div>
  );
};

export default React.memo(LineCharts) as typeof LineCharts;