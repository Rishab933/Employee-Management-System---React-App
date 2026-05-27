import React from 'react'

const AcceptTask = ({ data, taskIndex, employeeData, updateTaskStatus }) => {

  const handleStatusChange = (statusType) => {
    const updatedEmployee = JSON.parse(JSON.stringify(employeeData));
    const targetTask = updatedEmployee.tasks[taskIndex];

    targetTask.active = false; 
    
    if (statusType === 'completed') {
      targetTask.completed = true;
      updatedEmployee.taskCount.active = Math.max(0, updatedEmployee.taskCount.active - 1);
      updatedEmployee.taskCount.completed = (updatedEmployee.taskCount.completed || 0) + 1;
    } else if (statusType === 'failed') {
      targetTask.failed = true;
      updatedEmployee.taskCount.active = Math.max(0, updatedEmployee.taskCount.active - 1);
      updatedEmployee.taskCount.failed = (updatedEmployee.taskCount.failed || 0) + 1;
    }

    updateTaskStatus(updatedEmployee);
  };

  return (
    <div className="flex-shrink-0 w-[280px] sm:w-[325px] min-h-[320px] bg-zinc-800 border border-zinc-700/50 text-white p-6 rounded-2xl snap-start shadow-xl flex flex-col justify-between transition-all duration-300">
      <div>
        <div className="flex justify-between items-center">
          <span className="bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-md border border-emerald-500/20 shadow-sm">
            {data.category || "Task"}
          </span>
          <span className="text-xs sm:text-sm font-semibold opacity-75 text-zinc-400">
            {data.taskDate}
          </span>
        </div>
        
        <h2 className="mt-5 text-xl sm:text-2xl font-bold leading-snug">
          {data.taskTitle}
        </h2>
        <p className="text-sm mt-3 opacity-75 font-medium leading-relaxed text-zinc-300">
          {data.taskDescription}
        </p>
      </div>

      <div className="flex items-center justify-between gap-3 mt-6 w-full">
        <button 
          onClick={() => handleStatusChange('completed')}
          className="w-full bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white py-2 px-2 rounded-xl text-xs sm:text-sm font-semibold shadow-md transition-all cursor-pointer outline-none focus:ring-2 focus:ring-emerald-500/30"
        >
          Complete
        </button>
        <button 
          onClick={() => handleStatusChange('failed')}
          className="w-full bg-red-600 hover:bg-red-500 active:scale-95 text-white py-2 px-2 rounded-xl text-xs sm:text-sm font-semibold shadow-md transition-all cursor-pointer outline-none focus:ring-2 focus:ring-red-500/30"
        >
          Failed
        </button>
      </div>
    </div>
  )
}

export default AcceptTask;