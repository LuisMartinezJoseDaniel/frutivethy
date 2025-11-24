import {
  getExecutiveData,
  getIntegralData,
  getOperationalData,
} from "@/actions/get-dashboard-data";
import { DashboardLayout } from "@/components/admin/dashboard-layout";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "E-commerce Dashboard",
  description: "Enterprise dashboard for business analytics and management",
};

export default async function Page() {
  const [executive, operational, integral] = await Promise.all([
    getExecutiveData(),
    getOperationalData(),
    getIntegralData(),
  ]);
  return (
    <DashboardLayout
      executiveData={executive}
      operationalData={operational}
      integralData={integral}
    />
  );
}
