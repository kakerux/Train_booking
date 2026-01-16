import React from "react";

const RouteMap = ({onClose}) => {
  return (
    
     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      
      
      <div className="relative w-[90%] max-w-5xl h-[500px] bg-slate-900 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">

       
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 text-white text-xl hover:text-red-400"
        >
          ✕
        </button>

    
<iframe
  src="https://www.openstreetmap.org/export/embed.html?bbox=68,8,97,37"
  className="w-full h-full"
></iframe>
      </div>
    </div>
  );
};

export default RouteMap;
