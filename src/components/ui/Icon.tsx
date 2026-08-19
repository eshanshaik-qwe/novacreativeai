'use client';

import {
  PenTool,
  Palette,
  Share2,
  FileImage,
  Layout,
  PlayCircle,
  CreditCard,
  Mail,
  Sparkles,
  Target,
  Gem,
  Users,
  Award,
  Clock,
  Handshake,
  Instagram,
  Phone,
  MapPin,
  Send,
  MessageCircle,
  Check,
  Star,
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
  Sun,
  Moon,
  ArrowUpRight,
  ExternalLink,
  Briefcase,
  Circle,
  Building,
  Bird,
} from 'lucide-react';
import { cn } from '@/lib/utils';

type IconName =
  | 'PenTool'
  | 'Palette'
  | 'Share2'
  | 'FileImage'
  | 'Layout'
  | 'PlayCircle'
  | 'CreditCard'
  | 'Mail'
  | 'Sparkles'
  | 'Target'
  | 'Gem'
  | 'Users'
  | 'Award'
  | 'Clock'
  | 'Handshake'
  | 'Instagram'
  | 'Behance'
  | 'Dribbble'
  | 'Linkedin'
  | 'Twitter'
  | 'MailIcon'
  | 'Phone'
  | 'MapPin'
  | 'Send'
  | 'MessageCircle'
  | 'Check'
  | 'Star'
  | 'ChevronRight'
  | 'ChevronLeft'
  | 'Menu'
  | 'X'
  | 'Sun'
  | 'Moon'
  | 'ArrowUpRight'
  | 'ExternalLink';

const iconMap: Record<IconName, React.ComponentType<{ className?: string }>> = {
  PenTool,
  Palette,
  Share2,
  FileImage,
  Layout,
  PlayCircle,
  CreditCard,
  Mail,
  Sparkles,
  Target,
  Gem,
  Users,
  Award,
  Clock,
  Handshake,
  Instagram,
  Behance: Briefcase,
  Dribbble: Circle,
  Linkedin: Building,
  Twitter: Bird,
  MailIcon: Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
  Check,
  Star,
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
  Sun,
  Moon,
  ArrowUpRight,
  ExternalLink,
};

interface IconProps {
  name: IconName;
  className?: string;
  'aria-label'?: string;
}

export function Icon({ name, className, 'aria-label': ariaLabel }: IconProps) {
  const Component = iconMap[name];
  return (
    <Component
      className={cn('inline-flex shrink-0', className)}
      aria-hidden="true"
      {...(ariaLabel && { 'aria-label': ariaLabel })}
    />
  );
}