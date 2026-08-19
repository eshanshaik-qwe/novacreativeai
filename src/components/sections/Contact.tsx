'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { businessInfo } from '@/lib/constants';
import { cn } from '@/lib/utils';

interface FormData {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  timeline: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    projectType: '',
    budget: '',
    timeline: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    else if (formData.message.trim().length < 20) newErrors.message = 'Message must be at least 20 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitStatus('success');
    setFormData({ name: '', email: '', projectType: '', budget: '', timeline: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const whatsappUrl = `https://wa.me/${businessInfo.whatsapp}?text=${encodeURIComponent(businessInfo.whatsappMessage)}`;

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 lg:py-40 bg-neutral-950"
      aria-labelledby="contact-heading"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(217,163,58,0.05)_0%,_transparent_60%)]" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22 opacity=%220.02%22/%3E%3C/svg%3E')]" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          className="grid lg:grid-cols-2 gap-16 items-start"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-medium mb-6">
              Get In Touch
            </motion.span>
            <motion.h2 id="contact-heading" className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-100 mb-6">
              Let's Create <span className="text-amber-400">Something Remarkable</span>
            </motion.h2>
            <motion.p className="text-lg text-neutral-400 leading-relaxed mb-10">
              Ready to elevate your brand? Tell us about your project and we'll get back to you within 24 hours with initial thoughts and next steps.
            </motion.p>

            <motion.div className="space-y-6 mb-12">
              <ContactInfoItem icon="MailIcon" label="Email" value={businessInfo.email} href={`mailto:${businessInfo.email}`} />
              <ContactInfoItem icon="Phone" label="Phone" value={businessInfo.phone} href={`tel:${businessInfo.phone.replace(/\s/g, '')}`} />
              <ContactInfoItem icon="MapPin" label="Studio" value={businessInfo.address} />
            </motion.div>

            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-4 rounded-xl bg-gradient-to-r from-green-500 to-green-600 text-neutral-950 font-semibold hover:from-green-600 hover:to-green-700 transition-all duration-300 shadow-[0_10px_30px_rgba(34,197,94,0.3)]"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Icon name="MessageCircle" className="w-6 h-6" />
              <span>Chat on WhatsApp</span>
              <Icon name="ArrowUpRight" className="w-5 h-5" />
            </motion.a>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.form
              onSubmit={handleSubmit}
              className="p-8 md:p-10 rounded-3xl bg-neutral-900/50 border border-neutral-800"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              noValidate
            >
              <AnimatePresence mode="wait">
                {submitStatus === 'success' && (
                  <motion.div
                    key="success"
                    className="mb-8 p-6 rounded-2xl bg-green-500/10 border border-green-500/30 flex items-center gap-4"
                    initial={{ opacity: 0, y: -20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.95 }}
                  >
                    <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                      <Icon name="Check" className="w-6 h-6 text-green-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-green-400">Message Sent Successfully!</p>
                      <p className="text-green-500/80 text-sm">We'll get back to you within 24 hours.</p>
                    </div>
                  </motion.div>
                )}
                {submitStatus === 'error' && (
                  <motion.div
                    key="error"
                    className="mb-8 p-6 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center gap-4"
                    initial={{ opacity: 0, y: -20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.95 }}
                  >
                    <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center shrink-0">
                      <Icon name="X" className="w-6 h-6 text-red-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-red-400">Something Went Wrong</p>
                      <p className="text-red-500/80 text-sm">Please try again or email us directly.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <Input
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  error={errors.name}
                  placeholder="John Doe"
                  required
                  autoComplete="name"
                />
                <Input
                  label="Email Address"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  error={errors.email}
                  placeholder="john@company.com"
                  required
                  autoComplete="email"
                />
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-6">
                <SelectField
                  label="Project Type"
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  options={[
                    { value: '', label: 'Select project type' },
                    { value: 'branding', label: 'Brand Identity' },
                    { value: 'logo', label: 'Logo Design' },
                    { value: 'social', label: 'Social Media Design' },
                    { value: 'print', label: 'Print & Packaging' },
                    { value: 'digital', label: 'Digital & Motion' },
                    { value: 'custom', label: 'Custom Project' },
                  ]}
                />
                <SelectField
                  label="Budget Range"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  options={[
                    { value: '', label: 'Select budget range' },
                    { value: 'under-3k', label: 'Under $3,000' },
                    { value: '3k-8k', label: '$3,000 - $8,000' },
                    { value: '8k-15k', label: '$8,000 - $15,000' },
                    { value: '15k-30k', label: '$15,000 - $30,000' },
                    { value: '30k+', label: '$30,000+' },
                  ]}
                />
                <SelectField
                  label="Timeline"
                  name="timeline"
                  value={formData.timeline}
                  onChange={handleChange}
                  options={[
                    { value: '', label: 'Select timeline' },
                    { value: 'asap', label: 'ASAP (Rush)' },
                    { value: '1-2-months', label: '1-2 Months' },
                    { value: '2-4-months', label: '2-4 Months' },
                    { value: '4-6-months', label: '4-6 Months' },
                    { value: 'flexible', label: 'Flexible' },
                  ]}
                />
              </div>

              <Textarea
                label="Project Details"
                name="message"
                value={formData.message}
                onChange={handleChange}
                error={errors.message}
                placeholder="Tell us about your project, goals, challenges, and any specific requirements..."
                rows={5}
                required
              />

              <Button
                type="submit"
                size="lg"
                className="w-full mt-6"
                isLoading={isSubmitting}
              >
                <Icon name="Send" className="w-5 h-5 mr-2" />
                Send Project Inquiry
              </Button>

              <p className="text-center text-xs text-neutral-500 mt-4">
                By submitting, you agree to our <a href="#" className="text-amber-400 hover:text-amber-300 underline">Privacy Policy</a> and <a href="#" className="text-amber-400 hover:text-amber-300 underline">Terms of Service</a>.
              </p>
            </motion.form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function ContactInfoItem({ icon, label, value, href }: { icon: string; label: string; value: string; href?: string }) {
  return (
    <motion.div
      className="flex items-start gap-4 p-4 rounded-xl bg-neutral-900/50 border border-neutral-800 hover:border-amber-500/20 transition-all duration-300"
      whileHover={{ x: 4 }}
    >
      <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0">
        <Icon name={icon as any} className="w-6 h-6 text-amber-400" />
      </div>
      <div>
        <p className="text-xs font-medium text-amber-400 uppercase tracking-wide mb-1">{label}</p>
        {href ? (
          <a href={href} className="text-neutral-300 hover:text-amber-400 transition-colors">{value}</a>
        ) : (
          <p className="text-neutral-300">{value}</p>
        )}
      </div>
    </motion.div>
  );
}

function SelectField({
  label,
  name,
  value,
  onChange,
  options,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="w-full">
      <label htmlFor={name} className="block text-sm font-medium text-neutral-300 mb-2">
        {label}
      </label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className="w-full px-5 py-4 rounded-lg bg-neutral-900/50 border border-neutral-700 text-neutral-100 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-transparent hover:border-neutral-600 transition-all duration-300 appearance-none bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 fill=%22none%22 viewBox=%220 0 20 20%22%3E%3Cpath stroke=%22%2371717a%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22 stroke-width=%221.5%22 d=%22M6 8l4 4 4-4%22/%3E%3C/svg%3E')] bg-[right_1rem_center] bg-no-repeat pr-10"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}