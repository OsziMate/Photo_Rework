import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="font-krona relative w-full">
      <div className="flex items-center justify-between p-2 w-full">

        {/* Mobil cím – csak mobilon */}
        <span className="hidden max-sm:block text-2xl text-transparent [-webkit-text-stroke:1px_white] will-change-transform">
          KFST Media
        </span>

        {/* Hamburger – csak mobilon */}
        <button
          className="hidden max-sm:flex flex-col gap-1 z-50"
          onClick={() => setOpen(prev => !prev)}
        >
          <span className={`block h-1 w-8 bg-white transition-transform duration-300 ${open ? "rotate-45 translate-y-2" : ""}`}></span>
          <span className={`block h-1 w-8 bg-white transition-opacity duration-300 ${open ? "opacity-0" : ""}`}></span>
          <span className={`block h-1 w-8 bg-white transition-transform duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`}></span>
        </button>

        {/* Desktop menü – 640px felett mindig flex, NEM landscape alapján */}
        <div className="
          hidden 
          sm:flex 
          max-md:gap-5 lg:gap-20 
          mx-auto 
          [text-shadow:4px_4px_10px_white] 
          max-md:text-l lg:text-xl 
          text-white
        ">
          <a href="#rolunk" className="p-3 rounded-3xl transition duration-300 hover:-translate-y-1 hover:scale-110 hover:border-white hover:border-3">Rólunk</a>
          <a href="#projektek" className="p-3 rounded-3xl transition duration-300 hover:-translate-y-1 hover:scale-110 hover:border-white hover:border-3">Projektek</a>
          <a href="#kategoriak" className="p-3 rounded-3xl transition duration-300 hover:-translate-y-1 hover:scale-110 hover:border-white hover:border-3">Kategóriák</a>
          <a href="#kapcsolat" className="p-3 rounded-3xl transition duration-300 hover:-translate-y-1 hover:scale-110 hover:border-white hover:border-3">Kapcsolat</a>
        </div>
      </div>

      {/* Mobil menü – csak mobilon */}
      <div
        className={`
          hidden max-sm:flex 
          flex-col gap-4 text-center text-white 
          [text-shadow:4px_4px_10px_white]
          transition-all duration-500 overflow-hidden
          ${open ? "max-h-96 opacity-100 translate-y-0 pt-6" : "max-h-0 opacity-0 -translate-y-4 pt-0"}
        `}
      >
        <a href="#rolunk" onClick={() => setOpen(false)}>Rólunk</a>
        <a href="#projektek" onClick={() => setOpen(false)}>Projektek</a>
        <a href="#kategoriak" onClick={() => setOpen(false)}>Kategóriák</a>
        <a href="#kapcsolat" onClick={() => setOpen(false)}>Kapcsolat</a>
      </div>
    </nav>
  );
}
