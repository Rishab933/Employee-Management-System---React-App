import React, { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const CreateTask = () => {
  const [userData, setUserData] = useContext(AuthContext);

  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [assignTo, setAssignTo] = useState("");
  const [category, setCategory] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    const newTaskObj = {
      taskTitle,
      taskDate,
      taskDescription,
      category,
      active: false,
      newTask: true,
      completed: false,
      failed: false,
    };

    const data = JSON.parse(localStorage.getItem("employees"));

    if (!data) {
      console.error("No employee data found.");
      return;
    }

    let employeeFound = false;

    data.forEach((elem) => {
      if (assignTo.trim().toLowerCase() === elem.name.trim().toLowerCase()) {
        elem.tasks.push(newTaskObj);
        if (elem.taskCount) {
          elem.taskCount.newTask = (elem.taskCount.newTask || 0) + 1;
        }
        employeeFound = true;
      }
    });

    if (!employeeFound) {
      alert(`Could not find an employee named "${assignTo}"`);
      return;
    }

    localStorage.setItem("employees", JSON.stringify(data));

    if (userData?.employees) {
      setUserData({ ...userData, employees: data });
    } else {
      setUserData(data);
    }

    setAssignTo("");
    setCategory("");
    setTaskDate("");
    setTaskDescription("");
    setTaskTitle("");
  };

  return (
    <div className="mt-10 bg-zinc-900/50 backdrop-blur-sm p-6 sm:p-8 md:p-10 rounded-2xl border border-zinc-800/80 shadow-xl max-w-6xl mx-auto">
      <h2 className="text-xl sm:text-2xl font-semibold mb-6 text-emerald-500 tracking-wide">
        Create New Task
      </h2>

      <form onSubmit={submitHandler} className="flex flex-col md:flex-row w-full items-start justify-between gap-8 md:gap-12">
        <div className="w-full md:w-1/2 space-y-4">
          <div className="flex flex-col items-start w-full">
            <label className="text-sm font-medium text-zinc-400 mb-1.5">Task Title</label>
            <input required value={taskTitle} onChange={(e) => setTaskTitle(e.target.value)} className="text-base py-2.5 px-4 w-full rounded-xl outline-none bg-zinc-800/40 border-2 border-zinc-700/60 placeholder:text-zinc-600 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all duration-300" type="text" placeholder="Make a UI Design" />
          </div>

          <div className="flex flex-col items-start w-full">
            <label className="text-sm font-medium text-zinc-400 mb-1.5">Date</label>
            <input required value={taskDate} onChange={(e) => setTaskDate(e.target.value)} className="text-base py-2.5 px-4 w-full rounded-xl outline-none bg-zinc-800/40 border-2 border-zinc-700/60 text-zinc-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all duration-300 [color-scheme:dark]" type="date" />
          </div>

          <div className="flex flex-col items-start w-full">
            <label className="text-sm font-medium text-zinc-400 mb-1.5">Assign to</label>
            <input required value={assignTo} onChange={(e) => setAssignTo(e.target.value)} className="text-base py-2.5 px-4 w-full rounded-xl outline-none bg-zinc-800/40 border-2 border-zinc-700/60 placeholder:text-zinc-600 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all duration-300" type="text" placeholder="Employee name" />
          </div>

          <div className="flex flex-col items-start w-full">
            <label className="text-sm font-medium text-zinc-400 mb-1.5">Category</label>
            <input required value={category} onChange={(e) => setCategory(e.target.value)} className="text-base py-2.5 px-4 w-full rounded-xl outline-none bg-zinc-800/40 border-2 border-zinc-700/60 placeholder:text-zinc-600 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all duration-300" type="text" placeholder="design, dev, etc." />
          </div>
        </div>

        <div className="w-full md:w-1/2 flex flex-col items-start justify-between h-full min-h-[340px]">
          <div className="flex flex-col items-start w-full h-full">
            <label className="text-sm font-medium text-zinc-400 mb-1.5">Description</label>
            <textarea required value={taskDescription} onChange={(e) => setTaskDescription(e.target.value)} className="text-base py-2.5 px-4 w-full h-52 md:h-64 rounded-xl outline-none bg-zinc-800/40 border-2 border-zinc-700/60 placeholder:text-zinc-600 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all duration-300 resize-none" placeholder="Detailed description of the assignment..."></textarea>
          </div>
          <button className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 px-6 rounded-xl mt-6 shadow-lg shadow-emerald-600/10 transition-all duration-300 cursor-pointer active:scale-[0.99] outline-none focus:ring-2 focus:ring-emerald-500/50">Create Task</button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;