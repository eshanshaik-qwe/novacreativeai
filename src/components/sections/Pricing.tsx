'use client';

import { motion } from 'framer-motion';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { pricingPackages } from '@/lib/constants';
import { cn } from '@/lib/utils';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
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

export function Pricing() {
  return (
    <section
      id="pricing"
      className="relative py-24 md:py-32 lg:py-40 bg-neutral-950"
      aria-labelledby="pricing-heading"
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
            Investment
          </motion.span>
          <motion.h2 id="pricing-heading" className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-100 mb-6">
            Transparent <span className="text-amber-400">Pricing</span> for Every Stage
          </motion.h2>
          <motion.p className="text-lg text-neutral-400 leading-relaxed">
            Choose the package that fits your needs. All prices are starting points—final scope determines exact investment.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          role="list"
          aria-label="Pricing packages"
        >
          {pricingPackages.map((pkg, index) => (
            <PricingCard key={pkg.id} pkg={pkg} index={index} />
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-neutral-500 mb-4">Need a custom scope? Let's discuss a tailored proposal.</p>
          <a href="#contact" className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 font-medium transition-colors">
            Request Custom Quote
            <Icon name="ArrowUpRight" className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function PricingCard({ pkg, index }: { pkg: typeof pricingPackages[0]; index: number }) {
  const isPopular = pkg.popular;

  return (
    <motion.article
      variants={itemVariants}
      className={cn(
        'relative p-8 rounded-2xl bg-neutral-900/50 transition-all duration-500',
        isPopular
          ? 'border-2 border-amber-500/30 shadow-[0_25px_50px_-12px_rgba(217,163,58,0.15)]'
          : 'border border-neutral-800 hover:border-amber-500/20'
      )}
      role="listitem"
    >
      {isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-neutral-950 text-sm font-semibold">
          Most Popular
        </div>
      )}

      <div className="mb-8">
        <h3 className="text-xl font-bold text-neutral-100 mb-2">{pkg.name}</h3>
        <p className="text-neutral-400 text-sm leading-relaxed">{pkg.description}</p>
      </div>

      <div className="mb-8">
        <div className="flex items-baseline gap-1 mb-2">
          <span className="text-4xl md:text-5xl font-bold text-neutral-100">${pkg.price.toLocaleString()}</span>
          <span className="text-neutral-500">/{pkg.period}</span>
        </div>
        <p className="text-xs text-neutral-500">Starting investment</p>
      </div>

      <ul className="space-y-4 mb-8" role="list" aria-label={`${pkg.name} package features`}>
        {pkg.features.map((feature, i) => (
          <motion.li
            key={i}
            className="flex items-start gap-3 text-neutral-300"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.1 + i * 0.05 }}
          >
            <Icon name="Check" className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <span>{feature}</span>
          </motion.li>
        ))}
        {pkg.notIncluded.length > 0 && (
          <>
            <li className="pt-4 border-t border-neutral-800" />
            {pkg.notIncluded.map((feature, i) => (
              <motion.li
                key={i}
                className="flex items-start gap-3 text-neutral-500 line-through"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.1 + i * 0.05 }}
              >
                <Icon name="Check" className="w-5 h-5 text-neutral-600 shrink-0 mt-0.5" />
                <span>{feature}</span>
              </motion.li>
            ))}
          </>
        )}
      </ul>

      <Button
        className="w-full"
        variant={isPopular ? 'primary' : 'outline'}
        size="lg"
        href="#contact"
      >
        {pkg.cta}
        <Icon name="ArrowUpRight" className="w-5 h-5 ml-2" />
      </Button>

      {isPopular && (
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 to-amber-600"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        />
      )}
    </motion.article>
  );
}