import "./SettingTabs.css";
import UserSettings from "../UserSettings/UserSettings";
function SettingTabs({ step }: { step: number }) {
  function handleStep() {
    switch (step) {
      case 1:
        return <UserSettings step={step}></UserSettings>;
      case 2:
        return (
          <div
            className={`size-40 bg-gray-400 ${step == 2 && `animate-fade`}`}
            key={step}
          ></div>
        );
    }
  }
  return (
    <div
      className="flex items-center flex-col gap-y-2 bg-chrome-toolbar rounded sm shadow-xs shadow-black/40 px-5 py-2 
box-content w-150 h-80 animate-fade-delayed"
    >
      {handleStep()}
    </div>
  );
}
export default SettingTabs;
