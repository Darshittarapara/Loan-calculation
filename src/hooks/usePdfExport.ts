import { useCallback, useState } from 'react';
import dayjs from 'dayjs';
import type { ExportLoanPayload } from '../types/loan.types';
import { formatINR } from '../utils/helper';

export function usePdfExport() {
  const [isExporting, setIsExporting] = useState(false);

  const downloadPdf = useCallback(async ({ input, summary, details }: ExportLoanPayload) => {
    if (details.length === 0) return;

    setIsExporting(true);
    try {
      const [{ default: pdfMake }, { default: pdfFonts }] = await Promise.all([
        import('pdfmake/build/pdfmake'),
        import('pdfmake/build/vfs_fonts'),
      ]);

      const vfsData =
        (pdfFonts as unknown as { pdfMake?: { vfs?: Record<string, string> } })?.pdfMake
          ?.vfs ?? pdfFonts;

      if (typeof pdfMake.addVirtualFileSystem === 'function') {
        pdfMake.addVirtualFileSystem(vfsData);
      } else {
        pdfMake.vfs = vfsData;
      }
      const summaryBody = [
        [
          { text: 'Amount', style: 'tableHeader' },
          { text: 'Interest', style: 'tableHeader' },
          { text: 'Tenure', style: 'tableHeader' },
          { text: 'EMI', style: 'tableHeader' },
          { text: 'Total Interest', style: 'tableHeader' },
          { text: 'Total Payment', style: 'tableHeader' },
        ],
        [
          formatINR(input.amount),
          `${input.interest}%`,
          `${input.tenure} Months`,
          formatINR(summary.emi),
          formatINR(summary.totalInterest),
          formatINR(summary.totalPayment),
        ],
      ];

      const detailsBody = [
        [
          { text: 'Month', style: 'tableHeader' },
          { text: 'Principal', style: 'tableHeader', alignment: 'right' },
          { text: 'Interest', style: 'tableHeader', alignment: 'right' },
          { text: 'EMI', style: 'tableHeader', alignment: 'right' },
          { text: 'Balance', style: 'tableHeader', alignment: 'right' },
        ],
        ...details.map((row) => [
          row.month,
          { text: formatINR(row.principal), alignment: 'right' },
          { text: formatINR(row.interest), alignment: 'right' },
          { text: formatINR(row.emi), alignment: 'right' },
          { text: formatINR(row.balance), alignment: 'right' },
        ]),
      ];

      const docDefinition = {
        pageSize: 'A4',
        pageMargins: [32, 36, 32, 36],
        content: [
          {
            columns: [
              { text: 'Loan Repayment Report', style: 'title' },
              {
                text: `Generated: ${dayjs().format('DD MMM YYYY')}`,
                style: 'date',
                alignment: 'right',
              },
            ],
            margin: [0, 0, 0, 16],
          },
          { text: 'Summary', style: 'sectionHeading', margin: [0, 0, 0, 6] },
          {
            table: {
              headerRows: 1,
              widths: ['*', 'auto', 'auto', '*', '*', '*'],
              body: summaryBody,
            },
            layout: 'lightHorizontalLines',
            margin: [0, 0, 0, 20],
          },
          {
            text: 'Monthly Repayment Schedule',
            style: 'sectionHeading',
            margin: [0, 0, 0, 6],
          },
          {
            table: {
              headerRows: 1,
              widths: ['auto', '*', '*', '*', '*'],
              body: detailsBody,
            },
            layout: 'lightHorizontalLines',
          },
        ],
        styles: {
          title: { fontSize: 18, bold: true, color: '#1e293b' },
          date: { fontSize: 10, color: '#64748b', margin: [0, 6, 0, 0] },
          sectionHeading: { fontSize: 13, bold: true, color: '#334155' },
          tableHeader: {
            bold: true,
            fontSize: 10,
            color: '#1e293b',
            fillColor: '#f1f5f9',
          },
        },
        defaultStyle: {
          fontSize: 10,
          color: '#0f172a',
        },
      };

      const fileName = `loan-details-${dayjs().format('YYYY-MM-DD')}.pdf`;
      pdfMake.createPdf(docDefinition).download(fileName);
    } catch {
      setIsExporting(false);
    } finally {
      setIsExporting(false);
      
    }
  }, []);

  return { downloadPdf, isExporting };
}
