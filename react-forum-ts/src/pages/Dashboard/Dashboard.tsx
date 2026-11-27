import "./Dashboard.css";
import DashboardCard from "../../components/DashboardCard/DashboardCard";
import SettingTabs from "../../components/SettingTabs/SettingTabs";
import { useState } from "react";
function Dashboard() {
  const [step, setStep] = useState<number>(1);
  return (
    <section className=" w-screen h-dvh flex items-center justify-center gap-x-1.5">
      <DashboardCard setStep={setStep}></DashboardCard>
      <SettingTabs step={step}></SettingTabs>
    </section>
  );
}
export default Dashboard;
