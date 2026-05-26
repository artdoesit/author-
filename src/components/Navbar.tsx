import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="absolute top-0 left-0 right-0 z-50 p-4 md:p-6 flex justify-between items-center py-6 md:py-8">
        <div className="text-2xl font-black tracking-tighter text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.1)]">
          AUTHOR.
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex glass-liquid px-8 py-3 rounded-full gap-8 items-center justify-center shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
          <a href="#home" className="text-sm font-semibold text-white/90 hover:text-white transition-colors uppercase tracking-widest">Home</a>
          <a href="#about" className="text-sm font-semibold text-white/90 hover:text-white transition-colors uppercase tracking-widest">About</a>
          <a href="#library" className="text-sm font-semibold text-white/90 hover:text-white transition-colors uppercase tracking-widest">Library</a>
        </div>

        <div className="hidden md:block">
          <button className="glass-liquid px-6 py-2.5 rounded-full text-sm font-semibold text-white hover:bg-white/20 transition-colors uppercase tracking-widest border border-white/60 hover:border-white shadow-[0_4px_15px_rgba(0,0,0,0.05)] hover:shadow-[0_6px_20px_rgba(255,255,255,0.15)]">
            Inquire
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden glass-liquid p-2.5 rounded-full text-white hover:text-slate-200 transition-colors z-50 shadow-[0_4px_15px_rgba(0,0,0,0.03)]"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      <div 
        className={`fixed inset-x-4 top-20 z-40 md:hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden rounded-2xl glass-liquid border border-white/60
          ${isOpen ? 'opacity-100 translate-y-0 pointer-events-auto shadow-[0_20px_40px_rgba(0,0,0,0.05)]' : 'opacity-0 -translate-y-4 pointer-events-none'}`}
      >
        <div className="flex flex-col p-6 gap-2 items-center">
          <a href="#home" onClick={() => setIsOpen(false)} className="text-sm font-semibold text-white/90 hover:text-white transition-colors uppercase tracking-widest w-full text-center py-4 border-b border-white/10">
            Home
          </a>
          <a href="#about" onClick={() => setIsOpen(false)} className="text-sm font-semibold text-white/90 hover:text-white transition-colors uppercase tracking-widest w-full text-center py-4 border-b border-white/10">
            About
          </a>
          <a href="#library" onClick={() => setIsOpen(false)} className="text-sm font-semibold text-white/90 hover:text-white transition-colors uppercase tracking-widest w-full text-center py-4 border-b border-transparent">
            Library
          </a>
          <button className="w-full mt-4 glass-liquid px-6 py-3 rounded-xl text-sm font-bold text-white hover:bg-white/20 transition-colors uppercase tracking-widest border border-white/80 shadow-[0_4px_15px_rgba(0,0,0,0.05)]">
            Inquire
          </button>
        </div>
      </div>
    </>
  );
}
