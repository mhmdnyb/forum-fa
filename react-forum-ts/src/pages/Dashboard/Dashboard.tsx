import "./Dashboard.css";
import DashboardCard from "../../components/DashboardCard/DashboardCard";
import SettingTabs from "../../components/SettingTabs/SettingTabs";
import { useState } from "react";
function Dashboard() {
  const [step, setStep] = useState<number>(1);
  return (
    <section className="w-full sm:w-screen min-h-dvh sm:h-dvh flex flex-col sm:flex-row items-center justify-center gap-y-1.5 sm:gap-y-0 sm:gap-x-1.5 px-2 py-4 sm:p-0">
      <DashboardCard setStep={setStep}></DashboardCard>
      <SettingTabs step={step}></SettingTabs>
    </section>
  );
}
export default Dashboard;
