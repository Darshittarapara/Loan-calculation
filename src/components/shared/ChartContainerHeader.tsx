import React from 'react';
import { FaUpRightAndDownLeftFromCenter } from 'react-icons/fa6';
import type { ChartContainerHeaderProps } from '../../types/charts.types';

const ChartContainerHeader = ({
  title,
  canExpand = false,
  onExpand,
}: ChartContainerHeaderProps) => {
  return (
    <div className="flex items-center justify-between gap-2">
      <h3 className="card-title text-lg font-bold">{title}</h3>
      {canExpand && onExpand && (
        <button
          type="button"
          onClick={onExpand}
          className="btn btn-ghost btn-sm gap-1.5"
          aria-label={`Expand ${title}`}
        >
          <FaUpRightAndDownLeftFromCenter className="w-3.5 h-3.5" aria-hidden="true" />
          Expand
        </button>
      )}
    </div>
  );
};

export default React.memo(ChartContainerHeader);
