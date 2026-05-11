import React from "react";
import MainRoutes from "./routes/MainRoutes";
import Navbar from "./components/Navbar";

const App = () => {
  return (
    <div className="min-h-screen w-full bg-[#0f0f0f] text-white overflow-x-hidden">
      
      {/* Background Glow */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden">
        <div className="absolute top-[-120px] left-[-120px] w-[300px] h-[300px] bg-red-500/20 blur-3xl rounded-full"></div>

        <div className="absolute bottom-[-120px] right-[-120px] w-[300px] h-[300px] bg-orange-500/20 blur-3xl rounded-full"></div>
      </div>

      {/* Main Layout */}
      <div className="px-[6%] md:px-[10%] py-8">
        <Navbar />

        <MainRoutes />
      </div>
    </div>
  );
};

export default App;