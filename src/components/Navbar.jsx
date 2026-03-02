import { useState } from "react";

export default function Navbar(){
    const [open, setOpen] = useState(false);
    
    return(
        <nav>
            <div className="flex items-center justify-between">
                <span className="sm:hidden text-lg">KFST Media</span>

                <button
                className="sm:hidden text-[#182C4F] text-2xl"
                onClick={() => setOpen(prev => !prev)}
                >
                ☰
                </button>

                <div className="hidden sm:flex gap-10 mx-auto">
                <a href="#rolunk">Rólunk</a>
                <a href="#projektek">Projektek</a>
                <a href="#kategoriak">Kategóriák</a>
                <a href="#kapcsolat">Kapcsolat</a>
                </div>
            </div>

            {open && (
                <div className="sm:hidden flex flex-col gap-4 pt-6 text-center">
                <a href="#rolunk" onClick={() => setOpen(false)}>Rólunk</a>
                <a href="#projektek" onClick={() => setOpen(false)}>Projektek</a>
                <a href="#kategoriak" onClick={() => setOpen(false)}>Kategóriák</a>
                <a href="#kapcsolat" onClick={() => setOpen(false)}>Kapcsolat</a>
                </div>
            )}
        </nav>
    );
}