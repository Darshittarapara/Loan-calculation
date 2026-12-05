import React, { useMemo, useState } from "react";
import type { DetailsFields } from "../../types/loan.types";
import { COLUMNS, formatINR } from "../../utils/helper";
import DetailsHeader from "../shared/DetailsHeader";
import Pagination from "../shared/Pagination";

const Details = ({ data }: { data: DetailsFields[] }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);

  const totalPages = Math.max(1, Math.ceil(data.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedData = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return data.slice(start, start + pageSize);
  }, [data, safePage, pageSize]);

  const handlePageSizeChange = (size: number) => {
    setPageSize(size);
    setCurrentPage(1);
  };

  return (
    <section aria-label="Amortization Schedule">
      <div className="card bg-base-100 shadow-xl border border-base-300/60">
        <div className="card-body gap-4">
          <DetailsHeader months={data.length} />
          {data.length === 0 ? (
            <div className="rounded-box bg-base-200/60 border border-dashed border-base-300 p-8 text-center">
              <p className="font-medium text-base-content/80">
                No schedule generated yet
              </p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="table table-zebra w-full">
                  <thead>
                    <tr>
                      {COLUMNS.map(({ header }) => (
                        <th key={header}>{header}</th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {paginatedData.map((d) => (
                      <tr key={d.id}>
                        {COLUMNS.map((c) => (
                          <td key={c.key}>
                            {c.isFormatCurrency 
                              ? formatINR(d[c.key] as number)
                              : d[c.key] as string}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <Pagination
                currentPage={safePage}
                totalItems={data.length}
                pageSize={pageSize}
                onPageChange={setCurrentPage}
                onPageSizeChange={handlePageSizeChange}
              />
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default React.memo(Details);
