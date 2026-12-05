import { useMemo, type FC } from 'react'
import type { ChartDataProps } from '../../types/loan.types';
import { barchartarea, generateChartsData, linechartarea, piechartarea } from '../../utils/helper';
import ChartContainer from '../shared/ChartContainer';
import type { OutstandingLoanBalance, PaymentBreakdownData, PrincipalVsInterestData } from '../../types/charts.types';


const Charts:FC<ChartDataProps> = ({details, summary}) => {
    
    const chartsData = useMemo(() => {
        return  generateChartsData(summary,details);
    },[summary,details])

    
  return (
    <section aria-label="Loan Charts" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div>
        <ChartContainer<PrincipalVsInterestData>
          data={chartsData.principalVsInterestData}
          xAxisKey={"label"}
          areaKeys={barchartarea}
          type="bar"
          title="Principal Vs Interest"
        />
      </div>
      <div>
        <ChartContainer<OutstandingLoanBalance>
          data={chartsData.outstanding}
          xAxisKey={"label"}
          areaKeys={linechartarea}
          type="line"
          title="Outstanding loan balance"
        />
      </div>
      <div>
        <ChartContainer<PaymentBreakdownData>
          data={chartsData.paymentBreakdown}
          xAxisKey={"label"}
          areaKeys={piechartarea}
          type="pie"
          title="Total payment breakdown"
        />
      </div>
    </section>
  )
}

export default Charts