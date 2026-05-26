import { BookOpen } from 'lucide-react';

export function Library() {
  const books = [
    { title: "Neon Genesis", year: "2023", color: "from-white/40 to-slate-200/20" },
    { title: "The Chrome Tears", year: "2024", color: "from-slate-100/40 to-white/20" },
    { title: "Synthetic Sins", year: "2025", color: "from-slate-200/40 to-slate-100/20" },
    { title: "Quantum Dust", year: "2026", color: "from-white/40 to-slate-300/20" },
  ];

  return (
    <section id="library" className="relative py-20 md:py-32 mt-12 md:mt-20 px-4 md:px-20 max-w-[1400px] mx-auto z-20">
      <div className="absolute top-1/2 left-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-white/5 rounded-full blur-[100px] md:blur-[150px] pointer-events-none -z-10" />

      <div className="flex flex-col items-center justify-center text-center mb-12 md:mb-20">
        <BookOpen className="w-10 h-10 md:w-12 md:h-12 text-white mb-6 drop-shadow-[0_4px_15px_rgba(255,255,255,0.2)]" />
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-black tracking-tighter text-white mb-4">
          THE DIGITAL ARCHIVE
        </h2>
        <p className="text-white/80 font-medium max-w-xl mx-auto px-4 md:px-0">
          Explore the masterworks written over a decade of dedication to the craft. 
          Step into worlds meticulously constructed text by text.
        </p>
      </div>

      {/* Snap Scroll Carousel - Hidden scrollbar but scrollable on touch & trackpad */}
      <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 md:gap-8 pb-12 pt-4 md:pt-8 hide-scrollbar px-4 md:px-0">
        {books.map((book, i) => (
          <div 
            key={i} 
            className="relative flex-none w-[260px] md:w-[320px] h-[360px] md:h-[480px] snap-center group perspective-1000"
          >
            {/* The 3D Book Cover Box */}
            <div className={`w-full h-full glass-liquid rounded-lg border border-white/60 flex flex-col justify-end p-8 transition-all duration-700 transform-gpu group-hover:rotate-y-12 group-hover:scale-105 bg-gradient-to-br ${book.color} shadow-lg shadow-black/5`}>
               {/* 
                  Slot for mapping external texture/image:
                  <img src="/my-book-cover.jpg" className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay rounded-lg" />
               */}
               <div className="relative z-10 transition-transform duration-500 group-hover:-translate-y-2">
                 <div className="text-white/80 font-mono text-sm mb-2 font-bold">{book.year}</div>
                 <h3 className="text-2xl font-black text-white tracking-tight uppercase">{book.title}</h3>
                 <div className="mt-4 h-[3px] w-12 bg-white/30 group-hover:w-full group-hover:bg-white transition-all duration-500 rounded-full"></div>
               </div>
            </div>
            
            {/* Floor Reflection */}
            <div className={`absolute -bottom-8 left-0 right-0 h-32 bg-gradient-to-br ${book.color} blur-[40px] opacity-20 transform-gpu scale-y-[-0.5] pointer-events-none`}></div>
          </div>
        ))}
      </div>
    </section>
  );
}
