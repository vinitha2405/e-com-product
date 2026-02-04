import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const slides = [
  {
    id: 1,
    title: "Big Sale on Electronics",
    subtitle: "Up to 50% off on latest gadgets",
    cta: "Shop Now",
    link: "/products?category=electronics",
    bgClass: "bg-gradient-to-r from-secondary via-secondary/90 to-secondary/80",
    accent: "primary",
  },
  {
    id: 2,
    title: "Fashion Week Sale",
    subtitle: "Trendy styles at unbeatable prices",
    cta: "Explore Fashion",
    link: "/products?category=fashion",
    bgClass: "bg-gradient-to-r from-primary/90 via-primary/80 to-primary/70",
    accent: "secondary",
  },
  {
    id: 3,
    title: "Home Essentials",
    subtitle: "Transform your living space",
    cta: "Shop Home",
    link: "/products?category=home",
    bgClass: "bg-gradient-to-r from-accent/90 via-accent/80 to-accent/70",
    accent: "foreground",
  },
];

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative h-[300px] md:h-[400px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
          } ${slide.bgClass}`}
        >
          <div className="container h-full flex items-center">
            <div className="max-w-xl text-secondary-foreground animate-slide-up">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">{slide.title}</h2>
              <p className="text-lg md:text-xl mb-6 opacity-90">{slide.subtitle}</p>
              <Link to={slide.link}>
                <Button variant="cta" size="lg">
                  {slide.cta}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-card/80 rounded-full hover:bg-card transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-card/80 rounded-full hover:bg-card transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentSlide ? 'bg-primary' : 'bg-card/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
