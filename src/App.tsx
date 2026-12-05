import { Activity, useCallback, useState } from 'react';
import Details from './components/views/Details';
import DownloadDetails from './components/views/DownloadDetails';
import Form from './components/views/Form';
import Summary from './components/views/Summary';
import { defaultValues, type FormTypes } from './types/form.types';
import type { LoanData, LoanInputSummary } from './types/loan.types';
import { calculateEMI } from './utils/helper';
import Charts from './components/views/Charts';

function App() {
  const [loanInput, setLoanInput] = useState<LoanInputSummary>({
    amount: Number(defaultValues.amount),
    interest: Number(defaultValues.rate),
    tenure: Number(defaultValues.tenure) * 12,
  })
  const [isChartView, setIsChartView] = useState(false);
  const [data, setData] = useState<LoanData>(() =>
    calculateEMI(
      Number(defaultValues.amount),
      Number(defaultValues.rate),
      Number(defaultValues.tenure) * 12,
    ),
  );

  const onCalculate = useCallback((formData: FormTypes) => {
    const amount = Number(formData.amount);
    const interest = Number(formData.rate);
    const tenure = Number(formData.tenure) * 12;
    const result = calculateEMI(amount, interest, tenure);
    setLoanInput({ amount, interest, tenure });
    setData(result);
  }, []);

  const handleReset = useCallback(() => {
    onCalculate(defaultValues);
  }, [onCalculate]);

  const onToggle = () => {
    setIsChartView((prev) => !prev)
  }

  return (
    <div
      data-theme={"cupcake"}
      className="min-h-screen bg-base-200 text-base-content flex flex-col"
    >

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
        <Form onSubmit={onCalculate} onReset={handleReset} />

        <div className="flex justify-end">
          <DownloadDetails
          onToggle={onToggle}
          isChartView ={isChartView}
            data={{
              input: loanInput,
              summary: data.summary,
              details: data.details,
            }}
          />
        </div>

        <Activity mode={isChartView ? "visible" : "hidden"}>
          <Charts details={data.details} summary={data.summary} />
        </Activity>
        <Activity mode={isChartView ? "hidden" : "visible"}>
          <Summary {...data.summary} />
          <Details data={data.details} />
        </Activity>
      </main>
    </div>
  );
}

export default App;
