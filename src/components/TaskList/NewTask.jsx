import React from 'react'

const NewTask = ({ data, taskIndex, employeeData, updateTaskStatus }) => {

  const handleAccept = () => {
    const updatedEmployee = JSON.parse(JSON.stringify(employeeData));
    const targetTask = updatedEmployee.tasks[taskIndex];

    targetTask.newTask = false;
    targetTask.active = true;

    updatedEmployee.taskCount.newTask = Math.max(0, updatedEmployee.taskCount.newTask - 1);
    updatedEmployee.taskCount.active = (updatedEmployee.taskCount.active || 0) + 1;

    updateTaskStatus(updatedEmployee);
  };

  return (
    <div className="flex-shrink-0 w-[280px] sm:w-[325px] min-h-[320px] bg-amber-500 text-zinc-950 p-6 rounded-2xl snap-start shadow-xl flex flex-col justify-between transition-all duration-300">
      <div>
        <div className="flex justify-between items-center">
          <span className="bg-black/10 text-zinc-900 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-md shadow-sm border border-black/5">
            {data.category || "New"}
          </span>
          <span className="text-xs sm:text-sm font-semibold opacity-75 text-zinc-800">
            {data.taskDate}
          </span>
        </div>
        
        <h2 className="mt-5 text-xl sm:text-2xl font-bold leading-snug text-zinc-950">
          {data.taskTitle}
        </h2>
        <p className="text-sm mt-3 opacity-85 font-medium leading-relaxed text-zinc-900">
          {data.taskDescription}
        </p>
      </div>

      <div className="flex items-center justify-between gap-3 mt-6 w-full">
        <button 
          onClick={handleAccept}
          className="w-full bg-zinc-950 hover:bg-zinc-900 active:scale-95 text-white py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold shadow-md transition-all cursor-pointer outline-none focus:ring-2 focus:ring-zinc-700/50"
        >
          Accept Task
        </button>
      </div>
    </div>
  )
}

export default NewTask;