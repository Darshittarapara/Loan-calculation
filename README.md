# Loan EMI Calculator

A responsive Loan EMI Calculator built with React, TypeScript, and Vite. It calculates monthly EMI, total interest, and total payable amount, generates a paginated month-by-month amortization schedule, visualizes the breakdown with interactive charts, and supports exporting reports to Excel and PDF.

## Screenshots

### Calculator & Amortization Schedule
![Loan EMI Calculator - Schedule View](./public/UI_1.png)

### Interactive Charts View
![Loan EMI Calculator - Charts View](./public/UI_2.png)

## Features

- **EMI Calculation & Validation:** Validates loan amount, annual interest rate (including `0%` interest edge case), and tenure in years using `react-hook-form`.
- **Summary KPIs:** Displays Monthly EMI, Total Interest, and Total Payment formatted in INR (`en-IN`).
- **Amortization Schedule:** Paginated monthly breakdown (Month, Principal, Interest, EMI, Balance) with configurable rows per page.
- **Interactive Charts:**
  - **Principal vs Interest** stacked bar chart with a 4-period sliding window for long tenures and an expandable full-data dialog.
  - **Outstanding Loan Balance** line chart over the repayment period.
  - **Total Payment Breakdown** doughnut chart showing Principal vs Interest share and percentages.
- **Exports:** Download the summary and full repayment schedule as `.xlsx` (ExcelJS) or `.pdf` (pdfmake).

## EMI Formula

$$\text{EMI} = \frac{P \times r \times (1 + r)^n}{(1 + r)^n - 1}$$

Where:
- $P$ = Principal loan amount
- $r$ = Monthly interest rate ($\text{Annual Rate} / 1200$)
- $n$ = Tenure in months ($\text{Years} \times 12$)

When $r = 0$, $\text{EMI} = \frac{P}{n}$.

## Tech Stack

- **Framework:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS v4, DaisyUI v5
- **Forms & Validation:** `react-hook-form`
- **Charts:** `recharts`
- **Utilities & Exports:** `dayjs`, `exceljs`, `pdfmake`

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run linter
npm run lint

# Run Test Case
npm vitest run

# Build for production
npm run build

# Vercel Link
https://loan-calculation-eight.vercel.app/
```

