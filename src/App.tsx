/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero3D } from './components/Hero3D';
import { About } from './components/About';
import { Library } from './components/Library';

export default function App() {
  return (
    <div className="bg-[#7F8C8D] text-white min-h-screen font-sans antialiased selection:bg-white/30">
      <Navbar />
      
      <main className="relative">
        {/* Quote Block overlaying the Hero */}
        <div className="absolute top-36 md:top-40 left-0 right-0 w-full px-4 z-20 pointer-events-none text-center flex flex-col items-center">
            <p className="text-white font-serif italic text-lg md:text-2xl leading-relaxed opacity-95 mb-4 md:mb-6 max-w-2xl mx-auto drop-shadow-sm">
              "Crafting narratives that blend philosophical depth with futuristic landscapes."
            </p>
            <div className="w-16 h-[2px] bg-white/50 rounded-full"></div>
        </div>

        {/* The Hero3D component handles the scroll-pinned 3D canvas */}
        <Hero3D />
        
        {/* The sections that appear after the book turning is finished */}
        <div className="relative z-20">
          <About />
          <Library />
        </div>
      </main>
      
      <footer className="py-8 text-center text-white/70 font-medium text-sm glass mt-24 border-t border-white/20 tracking-wide uppercase">
        © 2026 COPYRIGHT RESERVED ARTDOESIT
      </footer>
    </div>
  );
}
