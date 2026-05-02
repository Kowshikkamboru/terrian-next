'use client';

import { Leaf, Rotate3d } from 'lucide-react';
import { useRef, useState } from 'react';

export function InteractiveViewer({ color, fabric }) {
  const cardRef = useRef(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  function handleMouseMove(event) {
    const bounds = cardRef.current?.getBoundingClientRect();

    if (!bounds) {
      return;
    }

    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 18;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * -18;
    setRotation({ x: y, y: x });
  }

  function handleMouseLeave() {
    setRotation({ x: 0, y: 0 });
  }

  return (
    <div className="relative flex aspect-[4/5] w-full cursor-crosshair items-center justify-center overflow-hidden rounded-[2rem] bg-stone-200 shadow-inner transition-colors dark:bg-stone-800 md:aspect-square">
      <div className="absolute left-4 top-4 z-10 flex flex-col gap-2">
        <span className="flex w-fit items-center gap-1.5 rounded-full border border-stone-200 bg-white/90 px-3 py-1.5 text-xs font-bold text-stone-800 shadow-sm backdrop-blur dark:border-stone-700 dark:bg-stone-900/90 dark:text-stone-200">
          <Rotate3d size={14} className="text-emerald-600 dark:text-emerald-400" /> Live 3D Preview
        </span>
        <span className="flex w-fit items-center gap-1.5 rounded-full border border-stone-200 bg-white/90 px-3 py-1.5 text-xs font-bold text-stone-800 shadow-sm backdrop-blur dark:border-stone-700 dark:bg-stone-900/90 dark:text-stone-200">
          <Leaf size={14} className="text-emerald-600 dark:text-emerald-400" /> {fabric}
        </span>
      </div>

      <div ref={cardRef} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} className="flex h-full w-full items-center justify-center" style={{ perspective: '1000px' }}>
        <div
          className="relative flex h-3/5 w-3/5 items-center justify-center overflow-hidden rounded-2xl shadow-2xl transition-transform duration-100 ease-out md:h-2/3 md:w-2/3"
          style={{
            backgroundColor: color,
            transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            className="absolute inset-0 opacity-20 mix-blend-overlay"
            style={{
              backgroundImage:
                'url("data:image/svg+xml,%3Csvg width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\' fill-rule=\'evenodd\'%3E%3Ccircle cx=\'3\' cy=\'3\' r=\'3\'/%3E%3Ccircle cx=\'13\' cy=\'13\' r=\'3\'/%3E%3C/g%3E%3C/svg%3E")',
              backgroundSize: fabric.includes('Bamboo') ? '4px 4px' : '8px 8px',
            }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-white/30" style={{ transform: 'translateZ(20px)' }} />
        </div>
      </div>
    </div>
  );
}
