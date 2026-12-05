import React from 'react';
import { Cell, Legend, Pie, PieChart, Tooltip } from 'recharts';
import type { PieChartsProps } from '../../types/charts.types';
import { formatINR } from '../../utils/helper';

const PIE_COLORS = ['#3b82f6', '#f97316', '#10b981', '#ec4899'];

const PieCharts = <T,>({
  data,
  nameKey,
  valueKey,
  height = '260px',
}: PieChartsProps<T>) => {
  return (
    <div className="flex flex-col gap-3 w-full">
      <PieChart
        responsive
        style={{
          width: '100%',
          height,
        }}
      >
        <Pie
          data={data}
          dataKey={valueKey}
          nameKey={nameKey}
          cx="50%"
          cy="50%"
          innerRadius="58%"
          outerRadius="85%"
          paddingAngle={3}
        >
          {data.map((_, idx) => (
            <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
          ))}
        </Pie>
        <Tooltip
          formatter={(value, _name, item) => {
            const pct = (item?.payload as { percentage?: number } | undefined)?.percentage;
            const formatted = formatINR(Number(value ?? 0));
            return pct !== undefined ? `${formatted} (${pct}%)` : formatted;
          }}
        />
        <Legend />
      </PieChart>
    </div>
  );
};

export default React.memo(PieCharts) as typeof PieCharts;
