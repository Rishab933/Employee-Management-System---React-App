import React from "react";
import Header from "../other/Header";
import CreateTask from "../other/CreateTask";
import AllTask from "../other/AllTask";

const AdminDashboard = ({data, role, changeUser}) => {
  return (
    <div className="min-h-screen w-full p-4 sm:p-6 md:p-10 bg-zinc-950 text-white">
      <Header data={data} role={role} changeUser={changeUser}/>
      <CreateTask />
      <AllTask />
    </div>
  );
};

export default AdminDashboard;