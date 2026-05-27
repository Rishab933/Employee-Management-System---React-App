import React from 'react'

const TaskListNumber = ({ data }) => {
  return (
    <div className='grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 w-full mt-10 text-white'>
        
        <div className='p-5 sm:p-6 md:py-6 md:px-9 bg-amber-500 rounded-xl transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-amber-500/10 text-zinc-950'>
            <h2 className='text-2xl sm:text-3xl font-bold'>{data?.newTask || 0}</h2>
            <h3 className='text-base sm:text-lg md:text-xl font-medium mt-1 opacity-90'>New Task</h3>
        </div>
        
        <div className='p-5 sm:p-6 md:py-6 md:px-9 bg-blue-500 rounded-xl transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-blue-500/10'>
            <h2 className='text-2xl sm:text-3xl font-bold'>{data?.completed || 0}</h2>
            <h3 className='text-base sm:text-lg md:text-xl font-medium mt-1 opacity-90'>Completed Task</h3>
        </div>
        
        <div className='p-5 sm:p-6 md:py-6 md:px-9 bg-emerald-500 rounded-xl transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-emerald-500/10'>
            <h2 className='text-2xl sm:text-3xl font-bold'>{data?.active || 0}</h2>
            <h3 className='text-base sm:text-lg md:text-xl font-medium mt-1 opacity-90'>Accepted Task</h3>
        </div>
        
        <div className='p-5 sm:p-6 md:py-6 md:px-9 bg-red-500 rounded-xl transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-red-500/10 text-white'>
            <h2 className='text-2xl sm:text-3xl font-bold'>{data?.failed || 0}</h2>
            <h3 className='text-base sm:text-lg md:text-xl font-medium mt-1 opacity-90'>Failed Task</h3>
        </div>

    </div>
  )
}

export default TaskListNumber;