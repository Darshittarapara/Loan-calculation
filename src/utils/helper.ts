import type { AreaKeys, GeneratedChartDataResponse, OutstandingLoanBalance, PaymentBreakdownData, PrincipalVsInterestData } from "../types/charts.types";
import type {
  DetailsColumnsFields,
  DetailsFields,
  LoanData,
  SummaryField,
} from "../types/loan.types";
import dayjs from "dayjs";

export const formatINR = (n: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(n);

export const calculateEMI = (
  principal: number,
  rate: number,
  months: number,
): LoanData => {
  if (principal <= 0 || months <= 0 || rate < 0) {
    return {
      summary: { emi: 0, totalInterest: 0, totalPayment: 0 },
      details: [],
    };
  }

  const r = parseFloat((rate / 1200).toFixed(8));
  const emi =
    r === 0
      ? principal / months
      : (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);

  const result: DetailsFields[] = [];

  const startDate = dayjs();
  let balance = principal;

  let totalPayment = 0;
  let totalInterest = 0;

  for (let i = 1; i <= months; i++) {
    const interest = balance * r;
    const principalPaid =
      i === months ? balance : Math.min(balance, emi - interest);
    const currentEMI = i === months ? principalPaid + interest : emi;
    balance -= principalPaid;
    totalPayment += currentEMI;
    totalInterest += interest;
    const date = startDate.add(i, "months")
    result.push({
      id: i,
      emi: Math.round(currentEMI),
      date,
      principal: Math.round(principalPaid),
      interest: Math.round(interest),
      balance: Math.round(balance),
      month: date.format("MMM YYYY"),
    });
  }

  const summary: SummaryField = {
    emi: Math.round(emi),
    totalInterest: Math.round(totalInterest),
    totalPayment: Math.round(totalPayment),
  };

  return {
    summary,
    details: result,
  };
};

export const generateChartsData = (summary: SummaryField, details: DetailsFields[]): GeneratedChartDataResponse => {
  const principalInterest = details.reduce((acc: PrincipalVsInterestData[], d) => {
    acc.push({
      principal: d.principal,
      label: d.month,
      interest: d.interest
    })

    return acc
  }, [])

  const outstandingLoanBalance = details.reduce((acc: OutstandingLoanBalance[],d) => {
    acc.push({
      label: d.month,
      balance: d.balance
    })

    return acc
  },[])

  const paymentBreakdown: PaymentBreakdownData[] =
    summary.totalPayment > 0
      ? [
          {
            label: "Total Principal",
            value: summary.totalPayment - summary.totalInterest,
            percentage: Number(
              (((summary.totalPayment - summary.totalInterest) / summary.totalPayment) * 100).toFixed(1)
            ),
          },
          {
            label: "Total Interest",
            value: summary.totalInterest,
            percentage: Number(
              ((summary.totalInterest / summary.totalPayment) * 100).toFixed(1)
            ),
          },
        ]
      : [];

  return {
    outstanding: outstandingLoanBalance,
    principalVsInterestData: principalInterest,
    paymentBreakdown,
  }
}

export const piechartarea: AreaKeys<PaymentBreakdownData>[] = [
  { key: "value" },
]


export const linechartarea: AreaKeys<OutstandingLoanBalance>[] = [
  { key: "balance", stackId: "1" },
]

export const barchartarea: AreaKeys<PrincipalVsInterestData>[] = [
  { key: "principal", stackId: "1" },
  { key: "interest", stackId: "1" }

]
export const COLUMNS: DetailsColumnsFields[] = [
  {
    header: "Month",
    key: "month",
  },
  {
    header: "Principal",
    key: "principal",
    isFormatCurrency: true,
  },
  {
    header: "Interest",
    key: "interest",
    isFormatCurrency: true,
  },
  {
    header: "EMI",
    key: "emi",
    isFormatCurrency: true,
  },
  {
    header: "Balance",
    key: "balance",
    isFormatCurrency: true,
  },
];
