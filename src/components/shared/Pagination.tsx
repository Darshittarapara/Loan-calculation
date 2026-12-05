import React, { useMemo } from 'react';

interface PaginationProps {
  currentPage: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
  pageSizeOptions?: number[];
}

const DEFAULT_PAGE_SIZES = [6, 12, 24, 36];

function getPageNumbers(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages: (number | 'ellipsis')[] = [1];

  if (current > 3) {
    pages.push('ellipsis');
  }

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  if (current < total - 2) {
    pages.push('ellipsis');
  }

  pages.push(total);
  return pages;
}

const Pagination = ({
  currentPage,
  totalItems,
  pageSize,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = DEFAULT_PAGE_SIZES,
}: PaginationProps) => {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);

  const pages = useMemo(
    () => getPageNumbers(safePage, totalPages),
    [safePage, totalPages],
  );

  if (totalItems === 0) return null;

  const startItem = (safePage - 1) * pageSize + 1;
  const endItem = Math.min(safePage * pageSize, totalItems);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-base-200">
      <div className="flex items-center gap-3 text-xs sm:text-sm text-base-content/70">
        <span>
          Showing <span className="font-semibold text-base-content">{startItem}</span>–
          <span className="font-semibold text-base-content">{endItem}</span> of{' '}
          <span className="font-semibold text-base-content">{totalItems}</span>
        </span>

        {onPageSizeChange && (
          <label className="flex items-center gap-1.5">
            <span className="hidden sm:inline">Rows:</span>
            <select
              value={pageSize}
              onChange={(e) => onPageSizeChange(Number(e.target.value))}
              className="select select-bordered select-xs"
              aria-label="Rows per page"
            >
              {pageSizeOptions.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      {totalPages > 1 && (
        <div className="join" role="navigation" aria-label="Pagination">
          <button
            type="button"
            className="join-item btn btn-sm"
            disabled={safePage === 1}
            onClick={() => onPageChange(safePage - 1)}
            aria-label="Previous page"
          >
            «
          </button>

          {pages.map((page, idx) =>
            page === 'ellipsis' ? (
              <button
                key={`ellipsis-${idx}`}
                type="button"
                className="join-item btn btn-sm btn-disabled"
                tabIndex={-1}
              >
                …
              </button>
            ) : (
              <button
                key={page}
                type="button"
                className={`join-item btn btn-sm ${
                  page === safePage ? 'btn-primary' : ''
                }`}
                onClick={() => onPageChange(page)}
                aria-current={page === safePage ? 'page' : undefined}
              >
                {page}
              </button>
            ),
          )}

          <button
            type="button"
            className="join-item btn btn-sm"
            disabled={safePage === totalPages}
            onClick={() => onPageChange(safePage + 1)}
            aria-label="Next page"
          >
            »
          </button>
        </div>
      )}
    </div>
  );
};

export default React.memo(Pagination);
