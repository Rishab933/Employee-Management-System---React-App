import React, { useContext, useEffect, useState } from "react";
import Login from "./components/Auth/Login";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import { AuthContext } from "./context/AuthProvider";

const App = () => {
  const [user, setUser] = useState(null);
  const [userData] = useContext(AuthContext);

  useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedInUser");
    if (loggedInUser) {
      setUser(JSON.parse(loggedInUser)); 
    }
  }, []);

  useEffect(() => {
    if (user && user.role === "employee" && userData?.employees) {
      const refreshedEmployee = userData.employees.find((e) => e.id === user.data.id);
      if (refreshedEmployee) {
        setUser((prev) => ({ ...prev, data: refreshedEmployee }));
      }
    }
  }, [userData]);

  const logOut = () => {
    setUser(null);
    localStorage.removeItem("loggedInUser");
  };

  const handleLogin = (email, password) => {
    const adminRecord = userData?.admin?.find((a) => a.email === email && a.password === password);
    
    if (adminRecord) {
      const adminSession = { role: "admin", data: adminRecord };
      setUser(adminSession);
      localStorage.setItem('loggedInUser', JSON.stringify(adminSession));
      return;
    } 

    if (userData?.employees) {
      const employeeRecord = userData.employees.find(
        (e) => e.email.trim() === email.trim() && e.password.trim() === password.trim()
      );
      
      if (employeeRecord) {
        const employeeSession = { role: "employee", data: employeeRecord };
        setUser(employeeSession);
        localStorage.setItem('loggedInUser', JSON.stringify(employeeSession));
      } else {
        alert("Invalid Email or Password");
      }
    } else {
      alert("Database loading, please try again in a moment.");
    }
  };

  return (
    <div className="bg-[#111] min-h-screen text-white selection:bg-emerald-500 selection:text-black">
      {!user ? (
        <Login handleLogin={handleLogin} />
      ) : user.role === "admin" ? (
        <AdminDashboard data={user.data} role={'Admin'} changeUser={logOut}/>
      ) : user.role === "employee" ? ( 
        <EmployeeDashboard data={user.data} role={'Employee'} changeUser={logOut}/>
      ) : null}
    </div>
  );
};

export default App;