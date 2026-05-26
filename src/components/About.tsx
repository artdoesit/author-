import { ArrowRight, Sparkles, Feather, History, Globe, Cpu, Layers } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="relative py-20 md:py-32 px-4 md:px-20 max-w-7xl mx-auto z-20">
      <div className="absolute top-0 right-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-white/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none -z-10" />
      
      <div className="flex items-center gap-4 mb-10 md:mb-16">
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-sans font-black tracking-tighter text-white">
          THE AUTHOR
        </h2>
        <div className="flex-1 h-[1px] bg-gradient-to-r from-white/40 to-transparent ml-2 md:ml-4"></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        {/* Floating Glassmorphism Cards */}
        {[
          {
            icon: Feather,
            title: "Prose & Vision",
            body: "Crafting narratives that blend philosophical depth with futuristic landscapes."
          },
          {
            icon: Sparkles,
            title: "Liquid Narratives",
            body: "Exploring the bleeding edge of storytelling through interactive digital mediums."
          },
          {
            icon: History,
            title: "Legacy",
            body: "A robust portfolio spanning award-winning sci-fi anthologies and critical essays."
          },
          {
            icon: Globe,
            title: "World Building",
            body: "Constructing meticulously detailed universes and immersive ecological systems."
          },
          {
            icon: Cpu,
            title: "Cybernetics",
            body: "Critical essays diving into human-machine symbiosis and the digital future."
          },
          {
            icon: Layers,
            title: "Multi-layered",
            body: "Non-linear character arcs weaving across different timelines and mediums."
          }
        ].map((card, i) => (
          <div 
            key={i} 
            className="glass-liquid p-5 md:p-6 rounded-2xl hover:-translate-y-1 transition-transform duration-500 relative group border border-white/60"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <card.icon className="w-7 h-7 text-white mb-4 drop-shadow-[0_2px_10px_rgba(255,255,255,0.2)]" />
            <h3 className="text-lg font-bold text-white mb-2 tracking-tight">{card.title}</h3>
            <p className="text-sm text-white/80 leading-relaxed font-medium">
              {card.body}
            </p>
            <button className="mt-4 flex items-center text-xs font-bold text-white hover:text-white/70 transition-colors uppercase tracking-widest gap-2">
              Discover <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
