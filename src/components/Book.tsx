import { useRef, useLayoutEffect } from 'react';
import { Group } from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTexture } from '@react-three/drei';

gsap.registerPlugin(ScrollTrigger);

// Customizing the pages
const TOTAL_PAGES = 9;
const PAGE_WIDTH = 3.2;
const PAGE_HEIGHT = 4.5;
// Thickness of each page geometry
const PAGE_DEPTH = 0.01;

export function Book() {
  const groupRef = useRef<Group>(null);
  const pagesRefs = useRef<(Group | null)[]>([]);
  const coverTexture = useTexture('/cover.jpg');
  const backCoverTexture = useTexture('/back-cover.jpg');

  useLayoutEffect(() => {
    if (!groupRef.current) return;
    
    // We bind the scroll trigger to the tall hero container, allowing the pages
    // to turn linearly over the long scroll duration.
    const container = document.getElementById('hero-scroll-container');
    if (!container) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 2, // Increased scrub value for much smoother, buttery scroll interpolation
        }
      });

      // Keep the visual center of the book in the middle of the screen
      // It starts with the spine at X = -PAGE_WIDTH/2 (so closed book is centered)
      // and slides to X = 0 (so open book is centered)
      const startDelay = 1.5; // Stays closed briefly for initial scrolling so cover is fully visible
      const turnDuration = 2.0; // Slower turn speed for each page
      const staggerAmount = 1.2; // Longer gap between page turns

      tl.to(
        groupRef.current.position,
        {
          x: 0,
          duration: (TOTAL_PAGES - 1) * staggerAmount + turnDuration, 
          ease: 'power1.inOut',
        },
        startDelay
      );

      // Animate each page
      pagesRefs.current.forEach((pageGroup, index) => {
        if (!pageGroup) return;

        const staggerStart = startDelay + index * staggerAmount;
        
        // 1. Animate Rotation (Y-axis)
        tl.to(
          pageGroup.rotation,
          {
            y: -Math.PI,           // Flips the page over to the left side
            duration: turnDuration,
            ease: 'power2.inOut',
          },
          staggerStart
        );
        
        // 2. Animate Z-translation via Keyframes
        // This ensures the page pops up to clear other pages without clipping, 
        // then lands on the left stack correctly layered.
        tl.to(
          pageGroup.position,
          {
            keyframes: {
              "0%": { z: -index * PAGE_DEPTH },                  // Stacked right side (index 0 is front)
              "50%": { z: 0.3 },                                 // Peak pop-up height mid-turn toward camera
              "100%": { z: index * PAGE_DEPTH }                  // Stacked left side
            },
            duration: turnDuration,
            ease: 'none',
          },
          staggerStart
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <group ref={groupRef} position={[-PAGE_WIDTH / 2, 0, 0]}>
       {Array.from({ length: TOTAL_PAGES }).map((_, i) => {
         // Initial z-offset builds a stacked book on the right side
         const initZ = -i * PAGE_DEPTH;
         
         const isCover = i === 0;
         const isBackCover = i === TOTAL_PAGES - 1;
         
         return (
           <group 
             key={i} 
             ref={(el) => (pagesRefs.current[i] = el)} 
             position={[0, 0, initZ]}
           >
             {/* Offset the mesh so its left edge sits exactly at the parent's pivot origin (X=0) */}
             <mesh position={[PAGE_WIDTH / 2, 0, 0]} castShadow receiveShadow>
               <boxGeometry args={[PAGE_WIDTH, PAGE_HEIGHT, PAGE_DEPTH]} />
               
               {/* 
                 SLOTS FOR CUSTOM TEXTURES:
                 To add mapped texture images, user should replace meshPhysicalMaterial with an array 
                 mapping the textures (e.g. material={[spineMat, outsideMat, topMat, bottomMat, frontMat, backMat]})
                 For now, we render premium glassy/matte materials for the minimalist vibe.
               */}
                 {isCover ? (
                   <>
                     <meshPhysicalMaterial attach="material-0" color="#2C3E50" roughness={0.3} />
                     <meshPhysicalMaterial attach="material-1" color="#2C3E50" roughness={0.3} />
                     <meshPhysicalMaterial attach="material-2" color="#2C3E50" roughness={0.3} />
                     <meshPhysicalMaterial attach="material-3" color="#2C3E50" roughness={0.3} />
                     <meshPhysicalMaterial attach="material-4" map={coverTexture} roughness={0.5} clearcoat={0.5} clearcoatRoughness={0.1} />
                     <meshPhysicalMaterial attach="material-5" color="#2C3E50" roughness={0.3} />
                   </>
                 ) : isBackCover ? (
                   <>
                     <meshPhysicalMaterial attach="material-0" color="#2C3E50" roughness={0.3} />
                     <meshPhysicalMaterial attach="material-1" color="#2C3E50" roughness={0.3} />
                     <meshPhysicalMaterial attach="material-2" color="#2C3E50" roughness={0.3} />
                     <meshPhysicalMaterial attach="material-3" color="#2C3E50" roughness={0.3} />
                     <meshPhysicalMaterial attach="material-4" color="#2C3E50" roughness={0.3} />
                     <meshPhysicalMaterial attach="material-5" map={backCoverTexture} roughness={0.5} clearcoat={0.5} clearcoatRoughness={0.1} />
                   </>
                 ) : (
                   <meshPhysicalMaterial 
                     color="#F8F9FA" 
                     roughness={0.8}
                     metalness={0.1}
                     clearcoat={0.0}
                   />
                 )}
             </mesh>
           </group>
         );
       })}
    </group>
  );
}
