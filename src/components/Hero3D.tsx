import { Canvas, useThree } from '@react-three/fiber';
import { Environment, Float, PresentationControls } from '@react-three/drei';
import { Book } from './Book';
import { Suspense } from 'react';

function ResponsiveBookGroup({ children }: { children: React.ReactNode }) {
  const { viewport } = useThree();
  
  // Safely scale the book down for smaller mobile screens so it NEVER goes out of frame
  const scale = Math.min(0.95, viewport.width / 8.5); 

  return (
    // Base position centered. The Book component handles its own dynamic sliding to stay centered as it opens.
    <group position={[0, 0.3, 0]} scale={scale}>
      {children}
    </group>
  );
}

export function Hero3D() {
  return (
    // Super tall container to allow for a long scroll duration
    <div id="hero-scroll-container" className="relative h-[1500vh] w-full bg-[#7F8C8D]">
      
      {/* Background glow effects - Sleek neutral tones */}
      <div className="absolute top-0 left-1/4 w-[50vw] h-[50vh] bg-slate-300/30 rounded-full blur-[120px] pointer-events-none sticky z-0" />
      <div className="absolute top-1/2 right-1/4 w-[40vw] h-[40vh] bg-slate-200/20 rounded-full blur-[140px] pointer-events-none sticky z-0" />

      {/* Sticky container pin the 3D canvas to the screen during the scroll */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center z-10">
        
        {/* Background Ambient Text */}
        <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none opacity-[0.05]">
            <h1 className="text-[11vw] sm:text-[14vw] md:text-[18vw] font-black tracking-tighter text-white">PORTFOLIO</h1>
        </div>

        <div className="absolute z-10 w-full h-full cursor-grab active:cursor-grabbing">
          <Canvas camera={{ position: [0, 1, 7], fov: 45 }} dpr={[1, 2]}>
            <Suspense fallback={null}>
              <ambientLight intensity={1.2} color="#ffffff" />
              {/* Cinematic lighting setup for neutral theme */}
              <directionalLight position={[5, 10, 5]} intensity={2.0} castShadow color="#ffffff" shadowBias={-0.0001} />
              <directionalLight position={[-5, -10, -5]} intensity={1.0} color="#e2e8f0" />
              
              {/* Presentation controls let the user subtly orbit the book */}
              <PresentationControls 
                global 
                rotation={[0.2, -0.1, 0]} 
                polar={[-0.1, 0.2]} 
                azimuth={[-0.4, 0.4]}
                config={{ mass: 2, tension: 400 }}
              >
                <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.5}>
                   {/* Shift the book slightly to the left so it visually centers when fully opened */}
                   <ResponsiveBookGroup>
                      <Book />
                   </ResponsiveBookGroup>
                </Float>
              </PresentationControls>
              
              {/* Reflection and ambient environment mapping */}
              <Environment preset="city" />
            </Suspense>
          </Canvas>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 md:bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4">
           <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white animate-pulse">Scroll to read</span>
           <div className="w-[1px] h-12 md:h-16 bg-gradient-to-b from-white to-transparent"></div>
        </div>
      </div>
    </div>
  );
}
