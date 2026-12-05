import React from "react";
import type { KPICardProps } from "../../types/loan.types";

const KPICard = ({ title, value }: KPICardProps) => (
  <div className="stat">
    <div className="stat-title font-bold text-base-content">{title}</div>
    <div className={`stat-value font-normal text-3xl`}>{value}</div>
   
  </div>
);

export default React.memo(KPICard);