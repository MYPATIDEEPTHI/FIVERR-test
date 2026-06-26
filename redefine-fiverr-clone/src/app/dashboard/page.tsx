import DashboardContent from "@/components/dashboard/DashboardContent";
import { getDashboardSnapshot } from "@/lib/data/dashboard-service";

export default async function DashboardPage() {
  const initialData = await getDashboardSnapshot();

  return <DashboardContent initialData={initialData} />;
}
