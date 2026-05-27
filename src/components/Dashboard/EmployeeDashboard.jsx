import React from 'react'
import Header from '../other/Header'
import TaskListNumber from '../other/TaskListNumber'
import TaskList from '../TaskList/TaskList'

const EmployeeDashboard = ({data, role, changeUser}) => {
  //console.log(data)
  //console.log(role)
  return (
    <div className='p-10 bg-[#1c1c1c] h-full w-full'>
      <Header data={data} role={role} changeUser={changeUser}/>
      <TaskListNumber data={data.taskCount}/>
      <TaskList data={data}/>
    </div>
  )
}

export default EmployeeDashboard
