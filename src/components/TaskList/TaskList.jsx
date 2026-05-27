import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'
import AcceptTask from './AcceptTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'
import NewTask from './NewTask'

const TaskList = ({ data }) => {
  const [userData, setUserData] = useContext(AuthContext)

  const updateTaskStatus = (updatedEmployeeObj) => {
    const masterEmployees = userData?.employees ? [...userData.employees] : [...userData];

    const synchronizedData = masterEmployees.map((emp) => 
      emp.id === updatedEmployeeObj.id ? updatedEmployeeObj : emp
    );

    localStorage.setItem("employees", JSON.stringify(synchronizedData));

    if (userData?.employees) {
      setUserData({ ...userData, employees: synchronizedData });
    } else {
      setUserData(synchronizedData);
    }
  };

  return (
    <div id='taskcard' className='flex items-stretch justify-start gap-5 w-full mt-10 pb-4 overflow-x-auto snap-x snap-mandatory scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent'>

      {data?.tasks?.map((elem, idx) => {
        if (elem.newTask && !elem.active) {
          return (
            <NewTask 
              key={idx} 
              data={elem} 
              taskIndex={idx} 
              employeeData={data} 
              updateTaskStatus={updateTaskStatus}
            />
          )
        }
        if (elem.active) {
          return (
            <AcceptTask 
              key={idx} 
              data={elem} 
              taskIndex={idx} 
              employeeData={data} 
              updateTaskStatus={updateTaskStatus}
            />
          )
        }
        if (elem.completed) {
          return <CompleteTask key={idx} data={elem} />
        }
        if (elem.failed) {
          return <FailedTask key={idx} data={elem} />
        }
        return null;
      })}
      
      <div className='flex-shrink-0 w-[280px] sm:w-[325px] min-h-[320px] bg-zinc-900/40 border-2 border-dashed border-zinc-800/40 rounded-2xl snap-start flex flex-col items-center justify-center text-zinc-600 font-medium gap-1 p-6 text-center select-none'>
        <span className="text-xl">✨</span>
        <span className="text-sm">End of Assigned Logs</span>
      </div>
      
    </div>
  )
}

export default TaskList;