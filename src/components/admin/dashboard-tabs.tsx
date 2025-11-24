"use client";

import { ExecutiveData } from "@/actions/get-dashboard-data";
import { IntegralData } from "@/interfaces/get-dashboard-data.inteface";
import { OperationalData } from "@/interfaces/operational-data";
import * as Tabs from "@radix-ui/react-tabs";
import { ExecutiveTab } from "./tabs/executive-tab";
import { IntegralTab } from "./tabs/integral-tab";
import { OperationalTab } from "./tabs/operational-tab";

interface Props {
  executiveData: ExecutiveData;
  operationalData: OperationalData;
  integralData: IntegralData;
}

export function DashboardTabs({
  executiveData,
  operationalData,
  integralData,
}: Readonly<Props>) {
  return (
    <Tabs.Root defaultValue="executive" className="w-full">
      <Tabs.List className="flex gap-1 border-b border-border mb-6">
        <Tabs.Trigger
          value="executive"
          className="px-4 py-2 text-sm font-medium text-foreground hover:text-indigo-600 data-[state=active]:text-indigo-600 data-[state=active]:border-b-2 data-[state=active]:border-indigo-600 -mb-0.5"
        >
          Nivel Ejecutivo
        </Tabs.Trigger>
        <Tabs.Trigger
          value="operational"
          className="px-4 py-2 text-sm font-medium text-foreground hover:text-indigo-600 data-[state=active]:text-indigo-600 data-[state=active]:border-b-2 data-[state=active]:border-indigo-600 -mb-0.5"
        >
          Nivel Operacional
        </Tabs.Trigger>
        <Tabs.Trigger
          value="integral"
          className="px-4 py-2 text-sm font-medium text-foreground hover:text-indigo-600 data-[state=active]:text-indigo-600 data-[state=active]:border-b-2 data-[state=active]:border-indigo-600 -mb-0.5"
        >
          Nivel Integral
        </Tabs.Trigger>
      </Tabs.List>

      <Tabs.Content value="executive" className="outline-none">
        <ExecutiveTab executiveData={executiveData} />
      </Tabs.Content>
      <Tabs.Content value="operational" className="outline-none">
        <OperationalTab operationalData={operationalData} />
      </Tabs.Content>
      <Tabs.Content value="integral" className="outline-none">
        <IntegralTab integralData={integralData} />
      </Tabs.Content>
    </Tabs.Root>
  );
}
