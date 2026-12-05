const DetailsHeader = ({months}: {months: number}) => {
    return (
        <div className="flex items-center justify-between gap-2">
            <h3 className="card-title text-lg font-bold">
                Repayment Schedule
            </h3>
            <span className="badge badge-ghost">
                {months} Months
            </span>
        </div>

    )
}

export default DetailsHeader