'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const SLIDES = [
  {
    badge: "★ Destacado de la Semana",
    title: "Toyota RAV4 XLE Premium",
    sub: "Equipada con sistema de seguridad completo, techo panorámico y tracción AWD.",
    price: "US$32,500",
    year: "2024",
    km: "12.5K",
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1600&q=80",
    href: "/listings/rav4"
  },
  {
    badge: "Nuevo Inventario",
    title: "BMW X3 xDrive30i M Sport",
    sub: "Diseño deportivo, interior premium y tecnología de última generación.",
    price: "US$52,800",
    year: "2024",
    km: "0 km",
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=1600&q=80",
    href: "/listings/bmw-x3"
  },
  {
    badge: "Mejor Precio",
    title: "Honda CR-V EX-L Turbo",
    sub: "Confiabilidad Honda con motor turbo, asientos en cuero y Honda Sensing.",
    price: "US$28,900",
    year: "2023",
    km: "28K",
    image: "https://selfimotors.com/wp-content/uploads/2022/07/CRV-Exl-Roja-2018-9_resized.jpg",
    href: "/listings/honda-crv"
  }
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  };

  // Auto-play
  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section className="relative h-[85vh] w-full overflow-hidden bg-surface-900">
      {/* Slides Container */}
      <div 
        className="flex h-full transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {SLIDES.map((slide, idx) => (
          <div key={idx} className="relative min-w-full h-full flex items-center">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={idx === 0}
                className="object-cover brightness-[0.45]"
              />
            </div>

            {/* Content */}
            <div className="container relative z-10 px-6 mx-auto">
              <div className="max-w-2xl animate-fade-in-up">
                <span className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-widest text-white uppercase bg-brand-600 rounded-full">
                  {slide.badge}
                </span>
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
                  {slide.title}
                </h1>
                <p className="text-lg text-surface-200 text-white mb-8 max-w-lg">
                  {slide.sub}
                </p>

                {/* Stats */}
                <div className="flex gap-8 mb-10 border-l border-white/20 pl-6">
                  <div>
                    <p className="text-2xl font-bold text-white">{slide.price}</p>
                    <p className="text-xs uppercase text-white tracking-wider text-surface-400">Precio</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{slide.year}</p>
                    <p className="text-xs uppercase text-white tracking-wider text-surface-400">Año</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{slide.km}</p>
                    <p className="text-xs uppercase text-white tracking-wider text-surface-400">Kilómetros</p>
                  </div>
                </div>

                <Link 
                  href={slide.href}
                  className="inline-flex items-center px-8 py-4 bg-white text-surface-900 font-bold rounded-xl hover:bg-brand-50 transition-colors shadow-lg"
                >
                  Ver Este Vehículo <span className="ml-2">→</span>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-black/20 hover:bg-black/40 text-white backdrop-blur-md transition-all"
      >
        ‹
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-black/20 hover:bg-black/40 text-white backdrop-blur-md transition-all"
      >
        ›
      </button>

      {/* Indicator Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1.5 transition-all duration-300 rounded-full ${
              current === i ? 'w-8 bg-white' : 'w-2 bg-white/40'
            }`}
          />
        ))}
      </div>
    </section>
  );
}