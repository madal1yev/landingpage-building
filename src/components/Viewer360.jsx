import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, RotateCw, ZoomIn, ZoomOut } from 'lucide-react';

// Panoramic nature/environment images for each property
const panoramaScenes = {
  default: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=2400&q=80',
  luxury: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=2400&q=80',
  villa: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=2400&q=80',
  office: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=2400&q=80',
  studio: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=2400&q=80',
  penthouse: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=2400&q=80',
  commercial: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=2400&q=80',
};

// Street view style panoramic scenes for each property index
const panoramaStreetViews = [
  'https://images.unsplash.com/photo-1448630360428-65456585c5ac?w=2400&q=80', // modern street
  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=2400&q=80', // nature landscape
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=2400&q=80', // mountain nature
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=2400&q=80', // forest
  'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=2400&q=80', // sunrise nature
  'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=2400&q=80', // lake nature
];

export default function Viewer360({ show, onClose, title, image, propertyIndex = 0 }) {
  const [position, setPosition] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const lastX = useRef(0);
  const containerRef = useRef(null);
  const animRef = useRef(null);

  // Use different panoramic views based on property index for variety
  const sceneImage = panoramaStreetViews[propertyIndex % panoramaStreetViews.length];

  // Auto-pan when not dragging
  useEffect(() => {
    if (!show) return;
    if (!isDragging) {
      const animate = () => {
        setPosition(prev => prev + 0.15);
        animRef.current = requestAnimationFrame(animate);
      };
      animRef.current = requestAnimationFrame(animate);
    }
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [show, isDragging]);

  const handleMouseDown = useCallback((e) => {
    setIsDragging(true);
    lastX.current = e.clientX || e.touches?.[0]?.clientX || 0;
  }, []);

  const handleMouseMove = useCallback((e) => {
    if (!isDragging) return;
    const x = e.clientX || e.touches?.[0]?.clientX || 0;
    const delta = x - lastX.current;
    setPosition(prev => prev - delta * 0.5);
    lastX.current = x;
  }, [isDragging]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.2, 3));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.2, 0.5));
  const handleReset = () => { setPosition(0); setZoom(1); };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-2xl flex items-center justify-center p-2 sm:p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-base-100 rounded-[28px] max-w-6xl w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-base-200/20">
              <h3 className="text-lg font-bold truncate pr-4">
                {title || 'Atrofni Ko\'rish'} — 360° Panorama
              </h3>
              <div className="flex items-center gap-1.5">
                <button onClick={handleReset} className="p-2 rounded-xl hover:bg-base-200/50 transition-colors cursor-pointer" title="Reset">
                  <RotateCw className="w-4 h-4" />
                </button>
                <button onClick={handleZoomOut} className="p-2 rounded-xl hover:bg-base-200/50 transition-colors cursor-pointer" title="Zoom out">
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button onClick={handleZoomIn} className="p-2 rounded-xl hover:bg-base-200/50 transition-colors cursor-pointer" title="Zoom in">
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button onClick={onClose} className="p-2 rounded-xl hover:bg-base-200/50 transition-colors cursor-pointer" title="Close">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Panoramic Viewer */}
            <div
              ref={containerRef}
              className="relative aspect-[16/9] bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 overflow-hidden select-none cursor-grab active:cursor-grabbing"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onTouchStart={handleMouseDown}
              onTouchMove={handleMouseMove}
              onTouchEnd={handleMouseUp}
            >
              {/* Property Info Overlay */}
              <div className="absolute top-4 left-4 z-20 flex items-center gap-3">
                <div className="px-3 py-1.5 bg-black/50 backdrop-blur-sm text-white text-xs font-bold rounded-full flex items-center gap-1.5">
                  <div className={`w-2 h-2 rounded-full ${isDragging ? 'bg-blue-400' : 'bg-emerald-400'}`} />
                  360° Atrof
                </div>
                {image && (
                  <div className="px-3 py-1.5 bg-black/50 backdrop-blur-sm text-white text-xs rounded-full flex items-center gap-1.5">
                    <img src={image} alt="" className="w-5 h-5 rounded object-cover" />
                    <span className="truncate max-w-[100px]">{title}</span>
                  </div>
                )}
              </div>

              {/* Panoramic Image Container */}
              <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                <motion.div
                  className="w-[200%] h-full flex items-center"
                  animate={{
                    x: `${-((position % 100) + 100) % 100}%`,
                    scale: zoom,
                  }}
                  transition={{
                    x: {
                      type: 'tween',
                      ease: isDragging ? 'linear' : [0.25, 0.46, 0.45, 0.94],
                      duration: isDragging ? 0 : 0.5,
                    },
                    scale: {
                      type: 'spring',
                      stiffness: 300,
                      damping: 30,
                    },
                  }}
                >
                  {/* Main panoramic scene */}
                  <div className="relative w-1/2 h-full overflow-hidden rounded-none">
                    <img
                      src={sceneImage}
                      alt="Panoramic view"
                      className="w-full h-full object-cover"
                      draggable={false}
                    />
                    {/* Gradient overlays for depth */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20 pointer-events-none" />
                    <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
                  </div>
                  {/* Second copy for seamless wrap */}
                  <div className="relative w-1/2 h-full overflow-hidden rounded-none">
                    <img
                      src={sceneImage}
                      alt="Panoramic view"
                      className="w-full h-full object-cover"
                      draggable={false}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20 pointer-events-none" />
                    <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
                  </div>
                </motion.div>
              </div>

              {/* Center property marker */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none">
                <div className="w-0.5 h-20 bg-white/20 rounded-full" />
                <div className="w-4 h-4 -ml-2 -mt-10 rounded-full border-2 border-white/30 bg-blue-500/20 backdrop-blur-sm" />
              </div>

              {/* Drag hint */}
              {!isDragging && Math.abs(position) < 2 && (
                <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                  <motion.div
                    className="px-6 py-3 bg-black/40 backdrop-blur-sm rounded-2xl border border-white/10"
                    animate={{ opacity: [0, 0.8, 0] }}
                    transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                  >
                    <p className="text-white/80 text-sm font-medium flex items-center gap-2">
                      <span className="text-lg">👆</span>
                      Drag to look around — see the surroundings
                    </p>
                  </motion.div>
                </div>
              )}

              {/* Environment labels */}
              <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 flex gap-6">
                {['🌲 Nature', '🏘️ Area', '🌄 View'].map((label) => (
                  <span key={label} className="text-[10px] text-white/40 font-medium uppercase tracking-wider">
                    {label}
                  </span>
                ))}
              </div>

              {/* Progress bar */}
              <div className="absolute bottom-0 left-0 right-0 h-1 z-20 bg-black/30">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-sky-400 transition-all duration-300"
                  style={{ width: `${((position % 100 + 100) % 100)}%` }}
                />
              </div>
            </div>

            {/* Footer */}
            <div className="px-4 py-3 flex items-center justify-between">
              <p className="text-xs text-base-content/40">
                {isDragging ? '🔄 Drag to explore' : '👆 Drag left/right to see the surroundings'}
              </p>
              <p className="text-xs text-base-content/30">
                360° Panoramic View
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
