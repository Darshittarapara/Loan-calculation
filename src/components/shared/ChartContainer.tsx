import { Activity, useState } from 'react'
import type { ChartsContainerProps } from '../../types/charts.types';
import BarCharts from './BarCharts';
import ChartContainerHeader from './ChartContainerHeader';
import Dialog from './Dialog';
import LineCharts from './LineCharts';
import PieCharts from './PieCharts';

const ChartContainer = <T,>({ data, title, type, xAxisKey, areaKeys }: ChartsContainerProps<T>) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const expandedMinWidth = data.length > 36 ? `${data.length * 24}px` : undefined;

    const renderChart = (height?: string, minWidth?: string, visibleCount?: number) => {
        return <>
          <Activity mode={type === "bar" ? "visible" : "hidden"}>
            <BarCharts<T>
                data={data}
                xAxisKey={xAxisKey!}
                areaKeys={areaKeys!}
                height={height}
                minWidth={minWidth}
                visibleCount={visibleCount}
            />
        </Activity>
          <Activity mode={type === "line" ? "visible" : "hidden"}>
            <LineCharts<T>
                data={data}
                xAxisKey={xAxisKey!}
                areaKeys={areaKeys!}
                height={height}
                minWidth={minWidth}
            />
        </Activity>
          <Activity mode={type === "pie" ? "visible" : "hidden"}>
            <PieCharts<T>
                data={data}
                nameKey={xAxisKey!}
                valueKey={areaKeys![0].key}
                height={height}
            />
        </Activity>
        </>
    }

    return (
        <>
            <div className="card bg-base-100 shadow-xl border border-base-300/60 w-full">
                <div className="card-body gap-4">
                    <ChartContainerHeader
                        title={title}
                        canExpand={data.length > 0}
                        onExpand={() => setIsExpanded(true)}
                    />
                    {data.length === 0 ? (
                        <div className="rounded-box bg-base-200/60 border border-dashed border-base-300 p-8 text-center">
                            <p className="font-medium text-base-content/80">
                                No chart data generated yet
                            </p>
                        </div>
                    ) : (
                        <div className="w-full min-h-65">
                            {renderChart('240px', undefined, 4)}
                        </div>
                    )}
                </div>
            </div>

            <Dialog
                isOpen={isExpanded}
                onClose={() => setIsExpanded(false)}
                title={title}
                size="full"
            >
                <div className="w-full overflow-x-auto pb-2">
                    {renderChart('65vh', expandedMinWidth)}
                </div>
            </Dialog>
        </>
    )
}

export default ChartContainer