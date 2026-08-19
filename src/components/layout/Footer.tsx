'use client';

import { motion } from 'framer-motion';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { businessInfo, navLinks, services } from '@/lib/constants';
import { cn } from '@/lib/utils';

const socialLinks = [
  { name: 'Instagram', icon: 'Instagram', href: businessInfo.socialLinks.instagram },
  { name: 'Behance', icon: 'Behance', href: businessInfo.socialLinks.behance },
  { name: 'Dribbble', icon: 'Dribbble', href: businessInfo.socialLinks.dribbble },
  { name: 'LinkedIn', icon: 'Linkedin', href: businessInfo.socialLinks.linkedin },
  { name: 'Twitter', icon: 'Twitter', href: businessInfo.socialLinks.twitter },
];

const footerLinks = {
  Services: services.map((s) => ({ label: s.title, href: `#${s.id}` })),
  Company: [
    { label: 'About Us', href: '#about' },
    { label: 'Our Work', href: '#portfolio' },
    { label: 'Why Choose Us', href: '#why-us' },
    { label: 'Testimonials', href: '#testimonials' },
  ],
  Connect: [
    { label: 'Contact', href: '#contact' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Start a Project', href: '#contact' },
  ],
};

export function Footer() {
  const whatsappUrl = `https://wa.me/${businessInfo.whatsapp}?text=${encodeURIComponent(businessInfo.whatsappMessage)}`;

  return (
    <footer className="relative bg-neutral-950 border-t border-neutral-900" role="contentinfo">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(217,163,58,0.05)_0%,_transparent_60%)]" />
      
      <div className="relative max-w-7xl mx-auto px-6 py-20 lg:py-24">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <motion.div className="lg:col-span-2" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <motion.a href="#hero" className="flex items-center gap-2 mb-6" aria-label={`${businessInfo.name} - Home`}>
              <Icon name="Sparkles" className="w-8 h-8 text-amber-500" />
              <span className="text-2xl font-bold text-neutral-100">{businessInfo.name}</span>
            </motion.a>
            <motion.p className="text-neutral-400 mb-8 max-w-xs leading-relaxed">
              {businessInfo.description}
            </motion.p>
            <motion.div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-amber-400 hover:border-amber-500/50 hover:bg-neutral-800 transition-all duration-300"
                  whileTap={{ scale: 0.9 }}
                  whileHover={{ y: -2, rotate: 4 }}
                  aria-label={`Follow us on ${social.name}`}
                >
                  <Icon name={social.icon as any} className="w-5 h-5" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          <motion.nav initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} aria-label="Services">
            <h3 className="font-semibold text-neutral-100 mb-4">Services</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.Services.slice(0, 5).map((link) => (
                <motion.li key={link.label}>
                  <a href={link.href} className="text-neutral-400 hover:text-amber-400 transition-colors text-sm">
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <motion.li>
                <a href="#services" className="text-amber-400 hover:text-amber-300 text-sm font-medium flex items-center gap-1">
                  View All Services
                  <Icon name="ChevronRight" className="w-4 h-4" />
                </a>
              </motion.li>
            </ul>
          </motion.nav>

          <motion.nav initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} aria-label="Company">
            <h3 className="font-semibold text-neutral-100 mb-4">Company</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.Company.map((link) => (
                <motion.li key={link.label}>
                  <a href={link.href} className="text-neutral-400 hover:text-amber-400 transition-colors text-sm">
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }} aria-label="Contact">
            <h3 className="font-semibold text-neutral-100 mb-4">Get In Touch</h3>
            <ul className="space-y-3 text-sm text-neutral-400" role="list">
              <li className="flex items-center gap-2">
                <Icon name="MailIcon" className="w-4 h-4 text-amber-500 shrink-0" />
                <a href={`mailto:${businessInfo.email}`} className="hover:text-amber-400 transition-colors">{businessInfo.email}</a>
              </li>
              <li className="flex items-center gap-2">
                <Icon name="Phone" className="w-4 h-4 text-amber-500 shrink-0" />
                <a href={`tel:${businessInfo.phone.replace(/\s/g, '')}`} className="hover:text-amber-400 transition-colors">{businessInfo.phone}</a>
              </li>
              <li className="flex items-start gap-2">
                <Icon name="MapPin" className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>{businessInfo.address}</span>
              </li>
            </ul>
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400 hover:bg-green-500/20 transition-all text-sm font-medium"
              whileTap={{ scale: 0.98 }}
              whileHover={{ x: 2 }}
            >
              <Icon name="MessageCircle" className="w-4 h-4" />
              WhatsApp Chat
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          className="pt-8 border-t border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <motion.p className="text-neutral-500 text-sm">
            &copy; {new Date().getFullYear()} {businessInfo.name}. All rights reserved. Crafted with precision.
          </motion.p>

          <motion.div className="flex items-center gap-6 text-sm text-neutral-500">
            <a href="#" className="hover:text-amber-400 transition-colors">Privacy Policy</a>
            <span aria-hidden="true">·</span>
            <a href="#" className="hover:text-amber-400 transition-colors">Terms of Service</a>
            <span aria-hidden="true">·</span>
            <a href="#" className="hover:text-amber-400 transition-colors">Cookie Policy</a>
          </motion.div>

          <motion.a
            href="#hero"
            className="p-3 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-amber-400 hover:border-amber-500/50 transition-all"
            whileTap={{ scale: 0.9 }}
            whileHover={{ y: -2, rotate: -4 }}
            aria-label="Back to top"
          >
            <Icon name="ChevronRight" className="w-5 h-5 rotate-45" />
          </motion.a>
        </motion.div>
      </div>
    </footer>
  );
}