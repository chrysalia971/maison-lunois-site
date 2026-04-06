'use client';
import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';

export interface Pillar {
  id: string;
  title: string;
  description: string;
  images: string[];
}

export default function PillarSection({ pillar, reverse }: { pillar: Pillar, reverse: boolean }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImg, setCurrentImg] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setDirection(1);
    setCurrentImg((prev) => (prev === pillar.images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setDirection(-1);
    setCurrentImg((prev) => (prev === 0 ? pillar.images.length - 1 : prev - 1));
  };

  const variants = {
    enter: (direction: number) => {
      return {
        x: direction > 0 ? 1000 : -1000,
        opacity: 0
      };
    },
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => {
      return {
        zIndex: 0,
        x: direction < 0 ? 1000 : -1000,
        opacity: 0
      };
    }
  };

  const handleDragEnd = (e: any, { offset, velocity }: any) => {
    const swipe = Math.abs(offset.x) * velocity.x;
    if (swipe < -10000) {
      nextImage();
    } else if (swipe > 10000) {
      prevImage();
    }
  };

  return (
    <div className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}>
      <div className="w-full lg:w-1/2 flex flex-col items-start">
        <h3 className="font-headline text-2xl md:text-4xl mb-6 tracking-[0.05em]">{pillar.title}</h3>
        <p className="font-body text-on-surface/80 leading-relaxed mb-8 max-w-md">{pillar.description}</p>
        <div className="flex gap-4">
          <button onClick={prevImage} className="p-3 rounded-full border border-outline-variant/40 hover:border-primary text-on-surface hover:text-primary transition-colors">
            <ChevronLeft size={20} strokeWidth={1.5} />
          </button>
          <button onClick={nextImage} className="p-3 rounded-full border border-outline-variant/40 hover:border-primary text-on-surface hover:text-primary transition-colors">
            <ChevronRight size={20} strokeWidth={1.5} />
          </button>
        </div>
      </div>
      <div className="w-full lg:w-1/2 relative group cursor-pointer" onClick={() => setLightboxOpen(true)}>
        <div className="aspect-[4/5] overflow-hidden relative bg-surface-low">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={currentImg}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 }
              }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={handleDragEnd}
              className="absolute inset-0"
            >
              <Image src={pillar.images[currentImg]} alt={pillar.title} fill className="object-cover grayscale hover:grayscale-0 transition-all duration-700 opacity-80 hover:opacity-100" referrerPolicy="no-referrer" />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
            <ZoomIn className="text-primary w-12 h-12" />
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-xl flex flex-col items-center justify-center" 
            onClick={() => setLightboxOpen(false)}
          >
            <button onClick={() => setLightboxOpen(false)} className="absolute top-8 right-8 text-on-surface/60 hover:text-primary transition-colors z-[110]">
              <X size={32} strokeWidth={1} />
            </button>
            <div className="relative w-full max-w-6xl aspect-[4/5] md:aspect-video px-12 flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={currentImg}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.2 }
                  }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={1}
                  onDragEnd={handleDragEnd}
                  className="absolute inset-0"
                >
                  <Image src={pillar.images[currentImg]} alt={pillar.title} fill className="object-contain" referrerPolicy="no-referrer" />
                </motion.div>
              </AnimatePresence>
              {pillar.images.length > 1 && (
                <>
                  <button onClick={prevImage} className="absolute left-4 p-4 text-primary hover:brightness-110 z-[110]">
                    <ChevronLeft size={48} strokeWidth={1} />
                  </button>
                  <button onClick={nextImage} className="absolute right-4 p-4 text-primary hover:brightness-110 z-[110]">
                    <ChevronRight size={48} strokeWidth={1} />
                  </button>
                </>
              )}
            </div>
            <div className="absolute bottom-12 font-body text-sm font-light tracking-[0.2em] text-on-surface/80">
              {currentImg + 1} <span className="mx-2 opacity-30">/</span> {pillar.images.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
