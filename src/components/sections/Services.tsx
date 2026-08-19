'use client';

import { motion } from 'framer-motion';
import { Icon } from '@/components/ui/Icon';
import { services } from '@/lib/constants';
import { cn } from '@/lib/utils';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const hoverVariants = {
  y: -8,
  boxShadow: '0 25px 50px -12px rgba(217, 163, 58, 0.15)',
  borderColor: 'rgba(217, 163, 58, 0.3)',
  transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] },
};

export function Services() {
  return (
    <section
      id="services"
      className="relative py-24 md:py-32 lg:py-40 bg-neutral-950"
      aria-labelledby="services-heading"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(217,163,58,0.05)_0%,_transparent_60%)]" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.span
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-medium mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            What We Do
          </motion.span>
          
          <motion.h2
            id="services-heading"
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-100 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Services <span className="text-amber-400">Tailored</span> to Your Vision
          </motion.h2>
          
          <motion.p
            className="text-lg text-neutral-400 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            From brand strategy to motion design, we deliver comprehensive creative solutions that elevate your brand and drive results.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          role="list"
          aria-label="Our services"
        >
          {services.map((service, index) => (
            <motion.article
              key={service.id}
              className={cn(
                'relative group p-8 rounded-2xl bg-neutral-900/50 border border-neutral-800',
                'hover:border-amber-500/30 transition-all duration-500',
                'overflow-hidden'
              )}
              variants={itemVariants}
              whileHover={hoverVariants}
              role="listitem"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <motion.div
                  className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
                  whileHover={{ rotate: 6, scale: 1.1 }}
                >
                  <Icon name={service.icon as any} className="w-7 h-7 text-amber-400" />
                </motion.div>

                <h3 className="text-xl font-bold text-neutral-100 mb-3">{service.title}</h3>
                <p className="text-neutral-400 mb-6 leading-relaxed">{service.description}</p>

                <ul className="space-y-3 mb-8" role="list">
                  {service.features.map((feature, i) => (
                    <motion.li
                      key={i}
                      className="flex items-center gap-3 text-sm text-neutral-300"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.2 + i * 0.05 }}
                    >
                      <Icon name="Check" className="w-4 h-4 text-amber-500 shrink-0" />
                      {feature}
                    </motion.li>
                  ))}
                </ul>

                <div className="flex items-center justify-between pt-4 border-t border-neutral-800">
                  <span className="text-amber-400 font-semibold text-lg">
                    From ${service.startingPrice.toLocaleString()}
                  </span>
                  <motion.span
                    className="inline-flex items-center gap-1 text-sm font-medium text-amber-400 group-hover:gap-3 transition-all duration-300"
                    whileHover={{ x: 4 }}
                  >
                    View Details
                    <Icon name="ChevronRight" className="w-4 h-4" />
                  </motion.span>
                </div>
              </div>

              <motion.div
                className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 to-amber-600 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"
              />
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-neutral-500 mb-4">Need something unique? We love custom challenges.</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 font-medium transition-colors"
          >
            Discuss Custom Project
            <Icon name="ArrowUpRight" className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}