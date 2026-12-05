import type { DataKey } from 'recharts';


export type PrincipalVsInterestData = {
    label: string;
    principal: number;
    interest:number
}


export type OutstandingLoanBalance = {
    label: string;
    balance: number
}

export type PaymentBreakdownData = {
    label: string;
    value: number;
    percentage: number;
}

export type AreaKeys<T> = {
  key: DataKey<T, number>;
  stackId?: string;
};

export type BarChartsProps<T> = {
  data: T[];
  xAxisKey: DataKey<T, string>;
  areaKeys: AreaKeys<T>[];
  height?: number | string;
  minWidth?: number | string;
  visibleCount?: number;
};

export type LineChartsProps<T> = {
  data: T[];
  xAxisKey: DataKey<T, string>;
  areaKeys: AreaKeys<T>[];
  height?: number | string;
  minWidth?: number | string;
};

export type PieChartsProps<T> = {
  data: T[];
  nameKey: DataKey<T, string>;
  valueKey: DataKey<T, number>;
  height?: number | string;
};

export type ChartsType = "bar" | "line" | "pie"
export type ChartsContainerProps<T> = {
    title: string;
    data: T[];
    type: ChartsType
    xAxisKey?: DataKey<T, string>;
    areaKeys?: AreaKeys<T>[];
}

export interface ChartContainerHeaderProps {
  title: string;
  canExpand?: boolean;
  onExpand?: () => void;
}

export type GeneratedChartDataResponse = {
  principalVsInterestData: PrincipalVsInterestData[];
  outstanding: OutstandingLoanBalance[];
  paymentBreakdown: PaymentBreakdownData[];
}