import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { CarModel } from '@/types';
import { formatPriceRange } from '@/utils/format';

interface HeroSliderProps {
  cars: CarModel[];
}

export default function HeroSlider({ cars }: HeroSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (cars.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % cars.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [cars.length]);

  useEffect(() => {
    setCurrentIndex(0);
  }, [cars]);

  if (cars.length === 0) return null;

  const currentCar = cars[currentIndex];

  const goPrev = () => {
    setCurrentIndex(prev => (prev - 1 + cars.length) % cars.length);
  };

  const goNext = () => {
    setCurrentIndex(prev => (prev + 1) % cars.length);
  };

  return (
    <section className="relative h-[70vh] min-h-[500px] max-h-[700px] overflow-hidden">
      {cars.map((car, index) => (
        <div
          key={car.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <div className="absolute inset-0">
            <img
              src={car.imageUrl}
              alt={car.name}
              className="w-full h-full object-cover"
            />
            <div className="gradient-overlay absolute inset-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent" />
          </div>
        </div>
      ))}

      <div className="relative h-full container flex items-center">
        <div
          key={`content-${currentCar.id}-${currentIndex}`}
          className="max-w-xl animate-fade-in-up"
        >
          <span className="inline-block px-3 py-1 bg-brand-gold/20 text-brand-gold text-xs font-medium tracking-wider mb-4">
            {currentCar.brand} · {currentCar.category}
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            {currentCar.name}
          </h1>
          <p className="text-lg text-brand-muted mb-2">
            {formatPriceRange(currentCar.priceMin, currentCar.priceMax)}
          </p>
          <p className="text-sm text-brand-muted mb-8 max-w-md">
            {currentCar.features.slice(0, 3).join(' · ')}
          </p>
          <div className="flex gap-4">
            <Link to="/test-drive" className="btn-primary">
              立即预约试驾
            </Link>
            <Link to="/models" className="btn-outline">
              查看详情
            </Link>
          </div>
        </div>
      </div>

      {cars.length > 1 && (
        <>
          <button
            onClick={goPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-brand-black/50 hover:bg-brand-black/80 text-white flex items-center justify-center transition-all duration-200 backdrop-blur-sm"
            aria-label="上一张"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={goNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-brand-black/50 hover:bg-brand-black/80 text-white flex items-center justify-center transition-all duration-200 backdrop-blur-sm"
            aria-label="下一张"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
            {cars.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-10 h-1 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-brand-gold'
                    : 'bg-white/30 hover:bg-white/50'
                }`}
                aria-label={`切换到第 ${index + 1} 张`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
