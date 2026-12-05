import React, { type FC } from 'react';
import { FaChartColumn, FaFileExcel, FaFilePdf, FaTableList } from 'react-icons/fa6';
import { useExcelExport } from '../../hooks/useExcelExport';
import { usePdfExport } from '../../hooks/usePdfExport';
import type { ExportLoanPayload } from '../../types/loan.types';

interface DownloadDetailsProps {
  data: ExportLoanPayload;
  onToggle: () => void
  isChartView:boolean

}

const DownloadDetails: FC<DownloadDetailsProps> = ({ data, onToggle,isChartView }) => {
  const { downloadExport, isExporting: isExcelExporting } = useExcelExport();
  const { downloadPdf, isExporting: isPdfExporting } = usePdfExport();

  const isDisabled = data.details.length === 0;

  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      <button
        type="button"
        onClick={onToggle}
        className="btn btn-success btn-sm gap-1.5"
      >
        {isChartView ? (
          <>
            <FaTableList className="w-3.5 h-3.5" aria-hidden="true" />
            Details Mode
          </>
        ) : (
          <>
            <FaChartColumn className="w-3.5 h-3.5" aria-hidden="true" />
            Chart Mode
          </>
        )}
      </button>
      <button
        type="button"
        onClick={() => downloadExport(data)}
        disabled={isDisabled || isExcelExporting}
        className="btn btn-success btn-sm gap-1.5"
      >
        {isExcelExporting ? (
          <span className="loading loading-spinner loading-xs" />
        ) : (
          <FaFileExcel className="w-3.5 h-3.5" aria-hidden="true" />
        )}
        Download Excel
      </button>

      <button
        type="button"
        onClick={() => downloadPdf(data)}
        disabled={isDisabled || isPdfExporting}
        className="btn btn-primary btn-sm gap-1.5"
      >
        {isPdfExporting ? (
          <span className="loading loading-spinner loading-xs" />
        ) : (
          <FaFilePdf className="w-3.5 h-3.5" aria-hidden="true" />
        )}
        Download PDF
      </button>
    </div>
  );
};

export default React.memo(DownloadDetails);
