import React from 'react'
import type { SummaryProps } from '../../types/loan.types';
import KPICard from '../shared/KPICard';
import { formatINR } from '../../utils/helper';

const Summary = ({ totalInterest, emi, totalPayment }: SummaryProps) => {
  return (
    <section aria-label="Loan Summary">
      <div className="stats stats-vertical md:stats-horizontal shadow-xl bg-base-100 border border-base-300/60 w-full">
        <KPICard title="Monthly EMI" value={formatINR(emi)} />
        <KPICard title="Total Interest" value={formatINR(totalInterest)} />
        <KPICard title="Total Payment" value={formatINR(totalPayment)} />
      </div>
    </section>
  );
};

export default React.memo(Summary)