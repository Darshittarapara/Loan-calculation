import type { Dayjs } from "dayjs";
export interface KPICardProps {
  title: string;
  value: string | number;
}

export interface DetailsFields {
  id: number;
  emi: number;
  principal: number;
  date: Dayjs // use for charts parts
  interest: number;
  balance: number;
  month: string;
}

export interface DetailsColumnsFields {
  header: string;
  key: keyof DetailsFields;
  isFormatCurrency?: boolean;
}

export interface SummaryField {
  emi: number;
  totalInterest: number;
  totalPayment: number;
}

export type SummaryProps = SummaryField;

export interface LoanData {
  summary: SummaryField;
  details: DetailsFields[];
}

export interface LoanInputSummary {
  amount: number;
  interest: number;
  tenure: number;
}

export interface ExportLoanPayload {
  input: LoanInputSummary;
  summary: SummaryField;
  details: DetailsFields[];
}

export type ChartDataProps = Omit<ExportLoanPayload, "input">
