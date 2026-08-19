'use client';

import { motion } from 'framer-motion';
import { Icon } from '@/components/ui/Icon';
import { businessInfo, whyChooseUs } from '@/lib/constants';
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

export function About() {
  return (
    <>
      <section
        id="about"
        className="relative py-24 md:py-32 lg:py-40 bg-neutral-950"
        aria-labelledby="about-heading"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(217,163,58,0.05)_0%,_transparent_60%)]" />
        
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div
            className="grid lg:grid-cols-2 gap-16 items-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <motion.span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-medium mb-6"
              >
                About Us
              </motion.span>
              
              <motion.h2
                id="about-heading"
                className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-100 mb-8"
              >
                We Craft <span className="text-amber-400">Visual Identities</span> That Resonate
              </motion.h2>
              
              <motion.div className="space-y-6" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
                <motion.p className="text-lg text-neutral-300 leading-relaxed">
                  Founded in 2018, Nova Creative emerged from a simple belief: design should be both beautiful and strategic. We're a team of senior designers, strategists, and craftspeople who've worked with global brands and ambitious startups alike.
                </motion.p>
                <motion.p className="text-lg text-neutral-400 leading-relaxed">
                  Our approach blends deep research, strategic thinking, and meticulous craftsmanship. We don't just create visuals—we build brand systems that work across every touchpoint, scale with your growth, and create genuine emotional connections with your audience.
                </motion.p>
              </motion.div>

              <motion.div className="grid grid-cols-2 gap-4 mt-12" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
                <StatNumber value="50+" label="Brands Transformed" />
                <StatNumber value="12+" label="Industry Awards" />
                <StatNumber value="8+" label="Years of Excellence" />
                <StatNumber value="98%" label="Client Retention" />
              </motion.div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-neutral-900">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                  alt="Nova Creative studio team working on design projects"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/60 via-transparent to-transparent" />
                
                <div className="absolute bottom-8 left-8 right-8">
                  <motion.div className="flex items-center gap-4 p-6 bg-neutral-950/80 backdrop-blur-sm rounded-2xl border border-neutral-800">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 flex items-center justify-center">
                      <Icon name="Sparkles" className="w-7 h-7 text-amber-400" />
                    </div>
                    <div>
                      <p className="text-neutral-100 font-semibold">Our Creative Process</p>
                      <p className="text-neutral-500 text-sm">Research → Strategy → Design → Refine → Deliver</p>
                    </div>
                  </motion.div>
                </div>

                <motion.div
                  className="absolute top-8 right-8 w-24 h-24 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center"
                  animate={{ rotate: [0, 2, -2, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <Icon name="PenTool" className="w-10 h-10 text-amber-400" />
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section
        id="why-us"
        className="relative py-24 md:py-32 lg:py-40 bg-neutral-900/50"
        aria-labelledby="why-us-heading"
      >
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <motion.span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-medium mb-6">
              Why Choose Us
            </motion.span>
            <motion.h2 id="why-us-heading" className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-100 mb-6">
              Six Reasons to <span className="text-amber-400">Partner With Us</span>
            </motion.h2>
            <motion.p className="text-lg text-neutral-400 leading-relaxed">
              We believe great design is a partnership. Here's what sets our approach apart.
            </motion.p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            role="list"
            aria-label="Why choose us reasons"
          >
            {whyChooseUs.map((reason, index) => (
              <motion.article
                key={reason.id}
                className="relative p-8 rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-amber-500/20 transition-all duration-500 group"
                variants={itemVariants}
                role="listitem"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <motion.div
                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
                    whileHover={{ rotate: 6, scale: 1.1 }}
                  >
                    <Icon name={reason.icon as any} className="w-7 h-7 text-amber-400" />
                  </motion.div>

                  <h3 className="text-xl font-bold text-neutral-100 mb-3">{reason.title}</h3>
                  <p className="text-neutral-400 leading-relaxed">{reason.description}</p>
                </div>

                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 to-amber-600 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"
                />
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}

function StatNumber({ value, label }: { value: string; label: string }) {
  return (
    <motion.div
      className="p-4 rounded-xl bg-neutral-900/50 border border-neutral-800"
      whileHover={{ y: -4, borderColor: 'rgba(217, 163, 58, 0.3)' }}
      transition={{ duration: 0.3 }}
    >
      <p className="text-3xl md:text-4xl font-bold text-amber-400 tracking-tight">{value}</p>
      <p className="text-sm text-neutral-500 mt-1">{label}</p>
    </motion.div>
  );
}