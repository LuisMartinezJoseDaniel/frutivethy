"use client";
import { ExecutiveData } from "@/actions/get-dashboard-data";
import { IntegralData } from "@/interfaces/get-dashboard-data.inteface";
import { OperationalData } from "@/interfaces/operational-data";
import { DashboardTabs } from "./dashboard-tabs";

interface Props {
  executiveData: ExecutiveData;
  operationalData: OperationalData;
  integralData: IntegralData;
}

export function DashboardLayout(props: Readonly<Props>) {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
        <p className="text-muted-foreground">
          Supervise el rendimiento de su negocio y tome medidas.
        </p>
      </div>

      {/* Tab Navigation */}
      <DashboardTabs {...props} />
    </div>
  );
}
