import React from 'react'

const FailedTask = ({ data }) => {
  return (
    <div className="flex-shrink-0 w-[280px] sm:w-[325px] min-h-[320px] bg-red-600 text-white p-6 rounded-2xl snap-start shadow-xl shadow-red-500/5 flex flex-col justify-between transition-all duration-300">
      <div>
        <div className="flex justify-between items-center">
          <span className="bg-black/20 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-md shadow-sm border border-black/10">
            {data.category || "Failed"}
          </span>
          <span className="text-xs sm:text-sm font-semibold opacity-75 text-red-100">
            {data.taskDate}
          </span>
        </div>
        
        <h2 className="mt-5 text-xl sm:text-2xl font-bold leading-snug opacity-90">
          {data.taskTitle}
        </h2>
        <p className="text-sm mt-3 opacity-80 font-medium leading-relaxed text-red-50">
          {data.taskDescription}
        </p>
      </div>

      <div className="flex items-center justify-between gap-3 mt-6 w-full">
        <button className="w-full bg-zinc-950/30 text-red-200 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold border border-red-400/20 outline-none cursor-not-allowed">
          ✕ Task Terminated / Failed
        </button>
      </div>
    </div>
  )
}

export default FailedTask;