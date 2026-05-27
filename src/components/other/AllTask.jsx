import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const AllTask = () => {
  const [userData] = useContext(AuthContext);
  const EmployeeData = userData?.employees || userData;

  if (!EmployeeData || !Array.isArray(EmployeeData)) {
    return <div className="text-zinc-500 p-6 text-center">Loading registry records...</div>;
  }

  return (
    <div className="w-full max-w-6xl mx-auto mt-6 bg-zinc-900/50 backdrop-blur-sm p-4 sm:p-6 rounded-2xl border border-zinc-800/80 shadow-xl">
      
      <div className="grid grid-cols-3 bg-zinc-800/60 py-3 px-4 mb-3 justify-between text-zinc-400 font-semibold text-xs sm:text-sm uppercase tracking-wider rounded-xl border border-zinc-700/30">
        <h2>Employee</h2>
        <h3>Task Title</h3>
        <h5 className="text-right md:text-left">Status</h5>
      </div>

      <div id="AdminPageTask" className="max-h-60 sm:max-h-80 overflow-y-auto space-y-2.5 pr-1">
        {EmployeeData.map((elem, key) => {
          const firstTask = elem.tasks?.[0];
          let status = "No Task";
          let statusColor = "border-zinc-700 text-zinc-500 bg-zinc-500/5";

          if (firstTask) {
            if (firstTask.active && firstTask.newTask) {
              status = "Pending";
              statusColor = "border-blue-500 text-blue-400 bg-blue-500/10";
            } else if (firstTask.active) {
              status = "Active";
              statusColor = "border-amber-500 text-amber-400 bg-amber-400/10";
            } else if (firstTask.completed) {
              status = "Completed";
              statusColor = "border-emerald-500 text-emerald-400 bg-emerald-400/10";
            } else if (firstTask.failed) {
              status = "Failed";
              statusColor = "border-red-500 text-red-400 bg-red-500/10";
            }
          }

          return (
            <div key={key} className="grid grid-cols-3 bg-zinc-800/30 hover:bg-zinc-800/50 py-3 px-4 justify-between items-center text-white rounded-xl border-l-4 border-emerald-500 transition-all duration-200">
              <h2 className="text-sm sm:text-base font-medium">{elem.name}</h2>
              <h3 className="text-xs sm:text-sm text-zinc-300 truncate pr-2">
                {firstTask ? firstTask.taskTitle : "No assignment"}
              </h3>
              <div className="text-right md:text-left">
                <span className={`${statusColor} text-xs font-semibold px-2.5 py-1 rounded-md border`}>
                  {status}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AllTask;