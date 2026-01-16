import React from 'react';
import "./Tailwind.css"


let Footer=()=>{
    return(
        <>


    <footer className="bg-[#0a1120] text-gray-400 py-16 px-8 font-sans">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">

                
                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-2">
                        
                        <svg 
                            viewBox="0 0 24 24" 
                            fill="none" 
                            stroke="currentColor" 
                            strokeWidth="2" 
                            strokeLinecap="round" 
                            strokeLinejoin="round" 
                            className="text-blue-500 w-8 h-8"
                        >
                            <rect x="4" y="3" width="16" height="16" rx="2" />
                            <path d="M4 11h16" />
                            <path d="M12 3v8" />
                            <path d="M8 19l-2 3" />
                            <path d="M16 19l2 3" />
                            <circle cx="8" cy="15" r="1" fill="currentColor" />
                            <circle cx="16" cy="15" r="1" fill="currentColor" />
                        </svg>
                        <h2 className="text-white text-2xl font-bold tracking-tight">RailEase</h2>
                    </div>
                    <p className="max-w-xs leading-relaxed text-sm">
                        Simplifying global rail travel with modern technology and AI assistance.
                    </p>
                </div>

                
                <div>
                    <h3 className="text-white font-bold text-lg mb-6">Explore</h3>
                    <ul className="flex flex-col gap-4 text-sm">
                        <li><a href="#" className="hover:text-white transition-colors">Routes</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Our Fleet</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Dining</a></li>
                    </ul>
                </div>

                
                <div>
                    <h3 className="text-white font-bold text-lg mb-6">Support</h3>
                    <ul className="flex flex-col gap-4 text-sm">
                        <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Ticket Refund</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                    </ul>
                </div>

            </div>
        </footer>

      </>
    )
    
}

export default Footer