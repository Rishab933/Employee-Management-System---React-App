import React from "react";

const Header = ({ data, role, changeUser }) => {
  const isEmployee = role?.toLowerCase() === 'employee';
  const currentUser = isEmployee ? data : (Array.isArray(data) ? data[0] : data);

  const displayName = currentUser?.name || (isEmployee ? "Employee" : "Admin User");
  const displayId = currentUser?.id || (isEmployee ? "E-99" : "A-01");

  const logOutUser = () => {
    if (changeUser) {
      changeUser();
    }
  };

  return (
    <div className="flex items-center justify-between text-white w-full p-4 md:p-6 bg-zinc-900/40 backdrop-blur-sm rounded-xl border border-zinc-800/50 shadow-md">
      <div>
        <h1 className="text-xl sm:text-2xl font-medium text-zinc-400 leading-tight">
          Hello <br />
          <span className="text-2xl sm:text-3xl font-semibold text-white tracking-wide">
            {displayName}👋
          </span>{" "}
          <br />
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs sm:text-sm font-medium text-zinc-400 bg-zinc-800/40 border border-zinc-700/30 rounded-md shadow-inner backdrop-blur-md">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
            <span className="capitalize text-zinc-300 font-semibold">
              {role || (isEmployee ? "Employee" : "Admin")}
            </span>
            <span className="text-zinc-500">|</span>
            <span>
              ID:{" "}
              <strong className="text-emerald-400 font-mono font-bold">
                {displayId}
              </strong>
            </span>
          </span>
        </h1>
      </div>

      <button 
        onClick={logOutUser}
        className="bg-red-600 text-white px-4 py-2 sm:px-6 sm:py-2.5 rounded-full text-base sm:text-lg font-medium shadow-lg shadow-red-600/20 cursor-pointer hover:bg-red-500 active:scale-95 transition-all duration-300 outline-none focus:ring-2 focus:ring-red-500/50"
      >
        Logout
      </button>
    </div>
  );
};

export default Header;