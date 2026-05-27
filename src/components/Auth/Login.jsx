import React, { useState } from "react";

const Login = ({handleLogin}) => {

  //console.log(handleLogin)

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(`Email: ${email}`);
    console.log(`Password: ${password}`);
    handleLogin(email, password)
    setEmail("");
    setPassword("");
  };

  return (
    <div className="flex min-h-screen w-screen items-center justify-center bg-zinc-950 p-4">
      <div className="w-full max-w-md border-2 border-emerald-600 rounded-2xl p-8 sm:p-12 md:p-16 bg-zinc-900/50 backdrop-blur-sm shadow-xl">
        <h2 className="text-3xl font-bold text-emerald-500 text-center mb-8 tracking-wide">
          Welcome Back
        </h2>
        
        <form
          onSubmit={handleSubmit}
          className="flex flex-col w-full gap-5"
        >
          <div className="flex flex-col w-full">
            <input
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border-2 border-emerald-600/70 bg-transparent text-white placeholder:text-zinc-600 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 py-3 px-5 text-lg md:text-xl outline-none rounded-full transition-all duration-300"
              type="email"
              placeholder="Enter your email"
            />
          </div>

          <div className="flex flex-col w-full">
            <input
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border-2 border-emerald-600/70 bg-transparent text-white placeholder:text-zinc-600 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 py-3 px-5 text-lg md:text-xl outline-none rounded-full transition-all duration-300"
              type="password"
              placeholder="Enter your password"
            />
          </div>

          <button className="w-full bg-emerald-600 py-3 px-5 text-lg md:text-xl text-white font-semibold outline-none rounded-full mt-2 hover:bg-emerald-500 active:scale-[0.98] transition-all duration-300 shadow-lg shadow-emerald-600/20 cursor-pointer">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;