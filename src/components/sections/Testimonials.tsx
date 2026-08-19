'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Icon } from '@/components/ui/Icon';
import { testimonials } from '@/lib/constants';
import { cn } from '@/lib/utils';

const itemVariants = {
  hidden: { opacity: 0, x: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
  exit: {
    opacity: 0,
    x: -50,
    scale: 0.95,
    transition: { duration: 0.3 },
  },
};

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const touchEnd = e.touches[0].clientX;
    const diff = touchStart - touchEnd;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goNext();
      else goPrev();
      setTouchStart(null);
    }
  };

  return (
    <section
      id="testimonials"
      className="relative py-24 md:py-32 lg:py-40 bg-neutral-950"
      aria-labelledby="testimonials-heading"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(217,163,58,0.05)_0%,_transparent_60%)]" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <motion.span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-medium mb-6">
            Client Stories
          </motion.span>
          <motion.h2 id="testimonials-heading" className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-100 mb-6">
            Trusted by <span className="text-amber-400">Visionary Brands</span>
          </motion.h2>
          <motion.p className="text-lg text-neutral-400 leading-relaxed">
            Don't just take our word for it. Hear from the founders and leaders we've partnered with.
          </motion.p>
        </motion.div>

        <div
          className="relative"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
        >
          <div className="overflow-hidden">
            <motion.div
              className="flex transition-transform duration-500 ease-[0.25,0.46,0.45,0.94]"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  className="w-full flex-shrink-0 px-4"
                  variants={itemVariants}
                >
                  <TestimonialCard testimonial={testimonial} />
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="flex items-center justify-center gap-4 mt-12">
            <motion.button
              onClick={goPrev}
              className="p-3 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-amber-400 hover:border-amber-500/50 transition-all duration-300"
              whileTap={{ scale: 0.9 }}
              aria-label="Previous testimonial"
            >
              <Icon name="ChevronLeft" className="w-6 h-6" />
            </motion.button>

            <div className="flex gap-2" role="tablist" aria-label="Testimonial navigation">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  role="tab"
                  aria-selected={currentIndex === index}
                  aria-label={`Go to testimonial ${index + 1}`}
                  onClick={() => goToSlide(index)}
                  className={cn(
                    'w-2.5 h-2.5 rounded-full transition-all duration-300',
                    currentIndex === index
                      ? 'bg-amber-500 w-8'
                      : 'bg-neutral-700 hover:bg-amber-500/50'
                  )}
                  whileTap={{ scale: 0.9 }}
                />
              ))}
            </div>

            <motion.button
              onClick={goNext}
              className="p-3 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-amber-400 hover:border-amber-500/50 transition-all duration-300"
              whileTap={{ scale: 0.9 }}
              aria-label="Next testimonial"
            >
              <Icon name="ChevronRight" className="w-6 h-6" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ testimonial }: { testimonial: typeof testimonials[0] }) {
  return (
    <div className="max-w-3xl mx-auto">
      <motion.div
        className="p-8 md:p-12 rounded-3xl bg-neutral-900/50 border border-neutral-800 hover:border-amber-500/20 transition-all duration-500 relative overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="absolute top-8 right-8 opacity-10">
          <Icon name="Star" className="w-16 h-16 text-amber-500" />
        </div>

        <div className="flex gap-1 mb-8 relative z-10">
          {Array.from({ length: testimonial.rating }, (_, i) => (
            <Icon key={i} name="Star" className="w-6 h-6 text-amber-500" />
          ))}
        </div>

        <motion.blockquote className="text-xl md:text-2xl lg:text-3xl text-neutral-100 leading-relaxed mb-10 relative z-10 font-light">
          &ldquo;{testimonial.quote}&rdquo;
        </motion.blockquote>

        <motion.div className="flex items-center gap-4 relative z-10">
          <motion.img
            src={testimonial.image}
            alt={testimonial.author}
            className="w-14 h-14 rounded-full object-cover ring-2 ring-amber-500/30"
            loading="lazy"
          />
          <div>
            <p className="font-semibold text-neutral-100">{testimonial.author}</p>
            <p className="text-sm text-neutral-500">{testimonial.role}, {testimonial.company}</p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}