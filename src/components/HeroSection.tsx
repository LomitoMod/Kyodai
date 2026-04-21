import { useEffect, useRef, useState } from 'react';
import { ImageWithFallback } from '../components/figma/imageWithFallback';

interface HeroSectionProps {
  images: string[];
}

export function HeroSection({ images }: HeroSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [dragStart, setDragStart] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, images.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const handleDragStart = (clientX: number) => {
    setIsDragging(true);
    setDragStart(clientX);
    setIsAutoPlaying(false);
  };

  const handleDragMove = (clientX: number) => {
    if (!isDragging) return;
    const offset = clientX - dragStart;
    setDragOffset(offset);
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);

    // Si el arrastre es mayor a 50px, cambia de imagen
    if (Math.abs(dragOffset) > 50) {
      if (dragOffset > 0) {
        // Arrastre a la derecha - ir a la imagen anterior
        const newIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1;
        setCurrentIndex(newIndex);
      } else {
        // Arrastre a la izquierda - ir a la siguiente imagen
        const newIndex = (currentIndex + 1) % images.length;
        setCurrentIndex(newIndex);
      }
    }

    setDragOffset(0);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  // Mouse events
  const handleMouseDown = (e: React.MouseEvent) => {
    handleDragStart(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    handleDragMove(e.clientX);
  };

  const handleMouseUp = () => {
    handleDragEnd();
  };

  const handleMouseLeave = () => {
    if (isDragging) {
      handleDragEnd();
    }
  };

  // Touch events
  const handleTouchStart = (e: React.TouchEvent) => {
    handleDragStart(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleDragMove(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    handleDragEnd();
  };

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-white to-gray-50 overflow-hidden">
      {/* Background Carousel */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div 
          ref={containerRef}
          className="relative w-full max-w-5xl h-[70vh] flex items-center justify-center px-16 cursor-grab active:cursor-grabbing select-none"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Images */}
          <div className="relative w-full h-full flex items-center justify-center">
            {images.map((image, index) => {
              const isCurrent = index === currentIndex;
              const isPrev = index === (currentIndex - 1 + images.length) % images.length;
              const isNext = index === (currentIndex + 1) % images.length;
              const isVisible = isCurrent || isPrev || isNext;

              let transform = 'translateX(0) scale(0.7)';
              let zIndex = 1;
              let opacity = 0;

              if (isCurrent) {
                const dragTransform = isDragging ? `translateX(${dragOffset}px)` : 'translateX(0)';
                transform = `${dragTransform} scale(1)`;
                zIndex = 10;
                opacity = 1;
              } else if (isPrev) {
                const dragTransform = isDragging ? `translateX(calc(-120% + ${dragOffset}px))` : 'translateX(-120%)';
                transform = `${dragTransform} scale(0.75)`;
                zIndex = 5;
                opacity = 0.5;
              } else if (isNext) {
                const dragTransform = isDragging ? `translateX(calc(120% + ${dragOffset}px))` : 'translateX(120%)';
                transform = `${dragTransform} scale(0.75)`;
                zIndex = 5;
                opacity = 0.5;
              }

              return (
                <div
                  key={index}
                  className={`absolute inset-0 ${isDragging ? '' : 'transition-all duration-700 ease-in-out'}`}
                  style={{
                    transform,
                    zIndex,
                    opacity: isVisible ? opacity : 0,
                    filter: isCurrent ? 'none' : 'brightness(0.7)',
                  }}
                >
                  <div
                    className={`w-full h-full rounded-2xl overflow-hidden shadow-2xl ${
                      isCurrent ? 'ring-4 ring-[#5B9BD5]' : ''
                    }`}
                    style={isCurrent ? {
                      boxShadow: '0 0 40px rgba(91, 155, 213, 0.5)',
                    } : {}}
                  >
                    <ImageWithFallback
                      src={image}
                      alt={`3D printing example ${index + 1}`}
                      className="w-full h-full object-cover pointer-events-none"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Carousel Indicators */}
      <div className="relative z-20 flex gap-2 justify-center mt-auto pb-8">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentIndex
                ? 'w-8 bg-[#5B9BD5]'
                : 'w-2 bg-gray-300 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
