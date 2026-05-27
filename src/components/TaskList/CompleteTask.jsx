import React from 'react'

const CompleteTask = ({ data }) => {
  return (
    <div className="flex-shrink-0 w-[280px] sm:w-[325px] min-h-[320px] bg-blue-600 text-white p-6 rounded-2xl snap-start shadow-xl shadow-blue-500/5 flex flex-col justify-between transition-all duration-300">
      <div>
        <div className="flex justify-between items-center">
          <span className="bg-white/20 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-md shadow-sm border border-white/10">
            {data.category || "Completed"}
          </span>
          <span className="text-xs sm:text-sm font-semibold opacity-75 text-blue-100">
            {data.taskDate}
          </span>
        </div>
        
        <h2 className="mt-5 text-xl sm:text-2xl font-bold leading-snug line-through opacity-80">
          {data.taskTitle}
        </h2>
        <p className="text-sm mt-3 opacity-85 font-medium leading-relaxed text-blue-50">
          {data.taskDescription}
        </p>
      </div>

      <div className="flex items-center justify-between gap-3 mt-6 w-full">
        <button className="w-full bg-zinc-900/40 text-white py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold border border-white/10 transition-all cursor-not-allowed outline-none">
          ✓ Completed Successfully
        </button>
      </div>
    </div>
  )
}

export default CompleteTask;