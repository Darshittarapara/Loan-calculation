import React, { type FC } from 'react';
import { useForm } from 'react-hook-form';
import { defaultValues, type FormTypes, type Props } from '../../types/form.types';
import { Input } from '../shared/Input';

const Form: FC<Props> = ({ onSubmit, onReset }) => {
  const {
    control,
    reset,
    formState: { errors },
    handleSubmit,
  } = useForm<FormTypes>({
    defaultValues: defaultValues,
  });

  const handleReset = () => {
    reset(defaultValues);
    onReset?.();
  };

  return (
    <div className="card bg-base-100 shadow-xl border border-base-300/60">
      <div className="card-body gap-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="card-title text-2xl font-bold">EMI Calculator</h2>
            <p className="text-sm text-base-content/70 mt-1">
              Enter your loan amount, annual interest rate, and repayment tenure.
            </p>
          </div>
          <span className="badge badge-primary badge-soft">Loan Details</span>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input<FormTypes, 'amount'>
              name="amount"
              control={control}
              errors={errors}
              label="Loan Amount"
              type="number"
              step="any"
              prefix="₹"
              placeholder="e.g. 20000"
              helperText="Principal amount borrowed"
              rules={{
                required: 'Please enter amount',
                validate: (value) => {
                  const num = parseFloat(value);
                  return (!Number.isNaN(num) && num > 0) || 'Amount must be greater than 0';
                },
              }}
            />

            <Input<FormTypes, 'rate'>
              name="rate"
              control={control}
              errors={errors}
              label="Interest Rate"
              suffix="% p.a."
              placeholder="e.g. 7.92"
              type="number"
              step="any"
              helperText="Annual rate of interest"
              rules={{
                required: 'Please enter interest rate',
                validate: (value) => {
                  const num = parseFloat(value);
                  return (!Number.isNaN(num) && num >= 0) || 'Negative interest rate not allowed';
                },
              }}
            />

            <Input<FormTypes, 'tenure'>
              name="tenure"
              control={control}
              errors={errors}
              label="Tenure"
              suffix="Years"
              type="number"
              step="any"
              placeholder="e.g. 1 Year"
              helperText="Repayment duration in years"
              rules={{
                required: 'Please enter tenure',
                validate: (value) => {
                  const num = parseFloat(value);
                  return (!Number.isNaN(num) && num > 0) || 'Tenure must be greater than 0';
                },
              }}
            />
          </div>

          <div className="card-actions justify-end pt-3 border-t border-base-200">
            <button
              type="button"
              onClick={handleReset}
              className="btn btn-ghost"
            >
              Reset
            </button>
            <button type="submit" className="btn btn-primary px-8">
              Calculate EMI
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default React.memo(Form);
