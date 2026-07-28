import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, RotateCw, ZoomIn, ZoomOut } from 'lucide-react';

const placeholderImages = [
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80',
  'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1200&q=80',
  'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80',
  'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80',
];

export default function Viewer360({ show, onClose, title, images }) {
  const [rotation, setRotation] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const lastX = useRef(0);
  const containerRef = useRef(null);

  const imgList = images && images.length > 0 ? images : placeholderImages;
  const currentIndex = Math.floor(((rotation % 360 + 360) % 360) / (360 / imgList.length)) % imgList.length;

  const handleMouseDown = useCallback((e) => {
    setIsDragging(true);
    lastX.current = e.clientX || e.touches?.[0]?.clientX || 0;
  }, []);

  const handleMouseMove = useCallback((e) => {
    if (!isDragging) return;
    const x = e.clientX || e.touches?.[0]?.clientX || 0;
    const delta = x - lastX.current;
    setRotation(prev => prev + delta * 0.5);
    lastX.current = x;
  }, [isDragging]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.2, 3));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.2, 0.5));
  const handleReset = () => { setRotation(0); setZoom(1); };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-xl flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-base-100 rounded-[28px] max-w-4xl w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-base-200/30">
              <h3 className="text-lg font-bold truncate pr-4">{title || '360° View'}</h3>
              <div className="flex items-center gap-2">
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

            {/* 360 Viewer */}
            <div
              ref={containerRef}
              className="relative aspect-[16/9] bg-gradient-to-br from-base-200 to-base-300 dark:from-base-800 dark:to-base-900 overflow-hidden cursor-grab active:cursor-grabbing select-none"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onTouchStart={handleMouseDown}
              onTouchMove={handleMouseMove}
              onTouchEnd={handleMouseUp}
            >
              {/* 360 Badge */}
              <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-black/50 backdrop-blur-sm text-white text-xs font-bold rounded-full">
                360°
              </div>

              {/* Drag hint */}
              {rotation === 0 && (
                <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                  <motion.p
                    className="text-white/30 text-sm font-medium"
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    ⟷ Drag to rotate 360°
                  </motion.p>
                </div>
              )}

              {/* Image */}
              <motion.img
                key={currentIndex}
                src={imgList[currentIndex]}
                alt={title || '360 view'}
                className="absolute inset-0 w-full h-full object-cover"
                style={{ 
                  transform: `scale(${zoom})`,
                  transition: isDragging ? 'none' : 'transform 0.3s ease',
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                draggable={false}
              />

              {/* Gradients */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/10 pointer-events-none" />
              <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />

              {/* Image counter */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 bg-black/50 backdrop-blur-sm text-white text-xs rounded-full">
                {currentIndex + 1} / {imgList.length}
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 text-center">
              <p className="text-xs text-base-content/40">
                {isDragging ? '🔄 Release to stop' : '👆 Click and drag left/right to rotate 360°'}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
