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
            className={`size-28 sm:size-40 bg-gray-400 my-auto sm:my-0 ${step == 2 && `animate-fade`}`}
            key={step}
          ></div>
        );
    }
  }
  return (
    <div
      className="flex items-center justify-center sm:justify-start flex-col gap-y-2 bg-chrome-toolbar rounded-sm shadow-xs shadow-black/40 px-4 sm:px-5 py-4 sm:py-2 
box-border sm:box-content w-full max-w-md sm:max-w-none sm:w-150 sm:mx-0 mx-3 min-h-68 sm:min-h-0 sm:h-80 animate-fade sm:animate-fade-delayed"
    >
      {handleStep()}
    </div>
  );
}
export default SettingTabs;
