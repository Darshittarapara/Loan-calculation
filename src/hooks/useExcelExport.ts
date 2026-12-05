import { useCallback, useState } from 'react';
import dayjs from 'dayjs';
import type ExcelJS from 'exceljs';
import type { ExportLoanPayload } from '../types/loan.types';

const HEADER_FILL: ExcelJS.Fill = {
  type: 'pattern',
  pattern: 'solid',
  fgColor: { argb: 'FF1E293B' },
};

const HEADER_FONT: Partial<ExcelJS.Font> = {
  bold: true,
  color: { argb: 'FFFFFFFF' },
  size: 11,
};

const CURRENCY_FORMAT = '#,##0.00';

const getWorkbookConstructor = (excelMod: unknown) => {
  const mod = excelMod as {
    Workbook?: typeof ExcelJS.Workbook;
    default?: { Workbook?: typeof ExcelJS.Workbook };
  };
  return mod.Workbook ?? mod.default?.Workbook;
};

const styleHeaderRow = (sheet: ExcelJS.Worksheet) => {
  const headerRow = sheet.getRow(1);
  headerRow.height = 24;
  headerRow.eachCell((cell) => {
    cell.fill = HEADER_FILL;
    cell.font = HEADER_FONT;
    cell.alignment = { vertical: 'middle', horizontal: 'center' };
  });
};

export function useExcelExport() {
  const [isExporting, setIsExporting] = useState(false);

  const downloadExport = useCallback(async ({ input, summary, details }: ExportLoanPayload) => {
    if (details.length === 0) return;

    setIsExporting(true);
    try {
      const excelModule = await import('exceljs');
      const WorkbookCtor = getWorkbookConstructor(excelModule);
      if (!WorkbookCtor) {
        throw new Error('ExcelJS Workbook constructor could not be resolved.');
      }

      const workbook = new WorkbookCtor();
      workbook.creator = 'Loan Calculator';
      workbook.created = new Date();

      const summarySheet = workbook.addWorksheet('Summary');
      summarySheet.columns = [
        { header: 'Amount', key: 'amount', width: 16, style: { numFmt: CURRENCY_FORMAT } },
        { header: 'Interest (%)', key: 'interest', width: 14 },
        { header: 'Tenure (Months)', key: 'tenure', width: 16 },
        { header: 'EMI', key: 'emi', width: 16, style: { numFmt: CURRENCY_FORMAT } },
        { header: 'Total Interest', key: 'totalInterest', width: 18, style: { numFmt: CURRENCY_FORMAT } },
        { header: 'Total Payment', key: 'totalPayment', width: 18, style: { numFmt: CURRENCY_FORMAT } },
      ];
      styleHeaderRow(summarySheet);

      const summaryRow = summarySheet.addRow({
        amount: input.amount,
        interest: input.interest,
        tenure: input.tenure,
        emi: summary.emi,
        totalInterest: summary.totalInterest,
        totalPayment: summary.totalPayment,
      });
      summaryRow.alignment = { vertical: 'middle', horizontal: 'right' };

      const detailsSheet = workbook.addWorksheet('Details');
      detailsSheet.columns = [
        { header: 'Month', key: 'month', width: 14 },
        { header: 'Principal', key: 'principal', width: 18, style: { numFmt: CURRENCY_FORMAT } },
        { header: 'Interest', key: 'interest', width: 18, style: { numFmt: CURRENCY_FORMAT } },
        { header: 'EMI', key: 'emi', width: 18, style: { numFmt: CURRENCY_FORMAT } },
        { header: 'Balance', key: 'balance', width: 20, style: { numFmt: CURRENCY_FORMAT } },
      ];
      styleHeaderRow(detailsSheet);

      details.forEach((item) => {
        const row = detailsSheet.addRow({
          month: item.month,
          principal: item.principal,
          interest: item.interest,
          emi: item.emi,
          balance: item.balance,
        });
        row.alignment = { vertical: 'middle', horizontal: 'right' };
        row.getCell(1).alignment = { vertical: 'middle', horizontal: 'center' };
      });

      const buffer = await workbook.xlsx.writeBuffer();
      const blob = new Blob([buffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `loan-details-${dayjs().format('YYYY-MM-DD')}.xlsx`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } finally {
      setIsExporting(false);
    }
  }, []);

  return { downloadExport, isExporting };
}
