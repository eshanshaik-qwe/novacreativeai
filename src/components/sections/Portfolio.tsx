'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Icon } from '@/components/ui/Icon';
import { portfolioItems, portfolioCategories } from '@/lib/constants';
import { cn } from '@/lib/utils';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
  exit: {
    opacity: 0,
    y: -30,
    scale: 0.95,
    transition: { duration: 0.3 },
  },
};

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [expandedItem, setExpandedItem] = useState<number | null>(null);

  const filteredItems = portfolioItems.filter(
    (item) => activeCategory === 'All' || item.category === activeCategory
  );

  const handleCategoryChange = useCallback((category: string) => {
    setActiveCategory(category);
    setExpandedItem(null);
  }, []);

  return (
    <section
      id="portfolio"
      className="relative py-24 md:py-32 lg:py-40 bg-neutral-950"
      aria-labelledby="portfolio-heading"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(217,163,58,0.05)_0%,_transparent_60%)]" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
        >
          <motion.span
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-medium mb-6"
          >
            Selected Work
          </motion.span>
          <motion.h2
            id="portfolio-heading"
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-100 mb-6"
          >
            Portfolio <span className="text-amber-400">Showcase</span>
          </motion.h2>
          <motion.p className="text-lg text-neutral-400 leading-relaxed">
            A curated collection of our recent work across branding, digital, print, and motion design.
          </motion.p>
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          role="tablist"
          aria-label="Filter portfolio by category"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {portfolioCategories.map((category) => (
            <motion.button
              key={category}
              role="tab"
              aria-selected={activeCategory === category}
              aria-controls="portfolio-panel"
              onClick={() => handleCategoryChange(category)}
              className={cn(
                'px-6 py-2 rounded-full text-sm font-medium transition-all duration-300',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950',
                activeCategory === category
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-neutral-950 shadow-[0_4px_20px_rgba(217,163,58,0.4)]'
                  : 'bg-neutral-900 text-neutral-400 hover:text-amber-400 hover:bg-neutral-800 border border-neutral-800'
              )}
              whileTap={{ scale: 0.95 }}
              whileHover={{ y: -2 }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            id="portfolio-panel"
            role="tabpanel"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            {filteredItems.map((item, index) => (
              <PortfolioItem
                key={item.id}
                item={item}
                index={index}
                isExpanded={expandedItem === item.id}
                onToggle={() => setExpandedItem(expandedItem === item.id ? null : item.id)}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-neutral-500 mb-4">Want to see more case studies with full process breakdowns?</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 font-medium transition-colors"
          >
            View Full Case Studies
            <Icon name="ArrowUpRight" className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function PortfolioItem({ item, index, isExpanded, onToggle }: { item: typeof portfolioItems[0]; index: number; isExpanded: boolean; onToggle: () => void }) {
  return (
    <motion.article
      variants={itemVariants}
      className="relative group cursor-pointer"
      onClick={onToggle}
      style={{ zIndex: isExpanded ? 100 : 1 }}
    >
      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-900">
        <motion.img
          src={item.image}
          alt={`${item.title} - ${item.category} project`}
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
          loading="lazy"
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <div className="absolute inset-0 flex items-end p-6 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
          <div className="w-full">
            <motion.span
              className="inline-block px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-medium mb-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              {item.category}
            </motion.span>
            <motion.h3 className="text-xl font-bold text-neutral-100 mb-2">
              {item.title}
            </motion.h3>
            <motion.p className="text-neutral-400 text-sm">
              {item.description}
            </motion.p>
          </div>
        </div>

        {isExpanded && (
          <motion.div
            className="absolute inset-0 bg-neutral-950/95 flex items-center justify-center p-6 z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-w-2xl w-full max-h-[80vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-medium mb-3 block">
                    {item.category}
                  </span>
                  <h3 className="text-2xl font-bold text-neutral-100 mb-2">{item.title}</h3>
                  <p className="text-neutral-400">{item.description}</p>
                </div>
                <motion.button
                  onClick={onToggle}
                  className="p-2 rounded-lg bg-neutral-900 text-neutral-400 hover:text-amber-400 hover:bg-neutral-800 transition-colors"
                  whileTap={{ scale: 0.9 }}
                  aria-label="Close project details"
                >
                  <Icon name="X" className="w-6 h-6" />
                </motion.button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {item.tags.map((tag, i) => (
                  <motion.div
                    key={i}
                    className="p-4 rounded-xl bg-neutral-900 border border-neutral-800"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                  >
                    <span className="text-xs font-medium text-amber-400 uppercase tracking-wide block mb-1">Deliverable</span>
                    <span className="text-neutral-300">{tag}</span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="flex gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <button className="flex-1 px-6 py-3 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 text-neutral-950 font-medium hover:from-amber-600 hover:to-amber-700 transition-all">
                  View Case Study
                </button>
                <button className="flex-1 px-6 py-3 rounded-lg bg-neutral-900 border border-neutral-700 text-neutral-300 font-medium hover:border-amber-500 hover:text-amber-400 transition-all">
                  Similar Projects
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.article>
  );
}