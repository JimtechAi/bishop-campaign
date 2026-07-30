import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Copy,
  Download,
  Facebook,
  FileText,
  Link2,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Share2,
  Twitter,
  Users,
} from 'lucide-react';
import { CANDIDATE_INFO } from '../data/campaignData';

type ShareChannel = 'whatsapp' | 'facebook' | 'linkedin' | 'x' | 'telegram';

type QuickAction = {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  external: boolean;
  download?: boolean;
};

const formatShareUrl = (channel: ShareChannel, pageUrl: string, title: string, description: string) => {
  const encodedUrl = encodeURIComponent(pageUrl);
  const encodedTitle = encodeURIComponent(title);
  const encodedDescription = encodeURIComponent(description);

  switch (channel) {
    case 'whatsapp':
      return `https://api.whatsapp.com/send?text=${encodeURIComponent(`${pageUrl}\n\n${title}\n${description}`)}`;
    case 'facebook':
      return `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
    case 'linkedin':
      return `https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}&summary=${encodedDescription}`;
    case 'x':
      return `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodeURIComponent(`${title} — ${description}`)}`;
    case 'telegram':
      return `https://t.me/share/url?url=${encodedUrl}&text=${encodeURIComponent(`${title}\n${description}`)}`;
    default:
      return pageUrl;
  }
};

const shareTitle = 'Vote Engr. Tolulope Oredope (Bishop) | Candidate for Social Secretary';
const shareDescription = 'Building Connections. Creating Memorable Experiences. Strengthening Our Community.';

export const ElectionCountdown: React.FC<{ targetDate?: string }> = ({ targetDate }) => {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    if (!targetDate) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => window.clearInterval(timer);
  }, [targetDate]);

  if (!targetDate) {
    return null;
  }

  const targetTime = new Date(targetDate).getTime();
  const remaining = Math.max(0, Math.floor((targetTime - now) / 1000));

  const days = Math.floor(remaining / 86400);
  const hours = Math.floor((remaining % 86400) / 3600);
  const minutes = Math.floor((remaining % 3600) / 60);
  const seconds = remaining % 60;

  const metrics = [
    { label: 'Days', value: days },
    { label: 'Hours', value: hours },
    { label: 'Minutes', value: minutes },
    { label: 'Seconds', value: seconds },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="mx-auto mt-8 w-full max-w-3xl rounded-2xl border border-[#D4AF37]/35 bg-[#1A1A1A]/85 p-4 sm:p-5 shadow-2xl backdrop-blur-md"
      aria-live="polite"
    >
      <div className="mb-4 flex flex-col gap-1 text-center sm:text-left sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#D4AF37]">Election Countdown</p>
          <h2 className="text-lg sm:text-xl font-serif text-white">Countdown to election day</h2>
        </div>
        <p className="text-[11px] text-white/70">Live timer updates every second.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {metrics.map((metric, index) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="rounded-xl border border-[#D4AF37]/20 bg-[#043927]/70 px-3 py-4 text-center"
          >
            <div className="text-3xl sm:text-4xl font-serif font-semibold text-white tabular-nums">
              {String(metric.value).padStart(2, '0')}
            </div>
            <div className="mt-1 text-[10px] font-mono uppercase tracking-[0.22em] text-[#D4AF37]">
              {metric.label}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export const CampaignShareDock: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [nativeShareAvailable, setNativeShareAvailable] = useState(false);
  const [pageUrl, setPageUrl] = useState('');
  const [copyState, setCopyState] = useState<'idle' | 'copied'>('idle');

  useEffect(() => {
    // Use a stable canonical URL so social preview crawlers always read the homepage metadata.
    setPageUrl(`${window.location.origin}/`);
    setNativeShareAvailable(typeof navigator !== 'undefined' && typeof navigator.share === 'function');
  }, []);

  const channels = useMemo(
    () => [
      {
        label: 'WhatsApp',
        icon: MessageCircle,
        href: formatShareUrl('whatsapp', pageUrl, shareTitle, shareDescription),
        color: 'text-[#25D366]',
      },
      {
        label: 'Facebook',
        icon: Facebook,
        href: formatShareUrl('facebook', pageUrl, shareTitle, shareDescription),
        color: 'text-[#1877F2]',
      },
      {
        label: 'LinkedIn',
        icon: Linkedin,
        href: formatShareUrl('linkedin', pageUrl, shareTitle, shareDescription),
        color: 'text-[#0A66C2]',
      },
      {
        label: 'X',
        icon: Twitter,
        href: formatShareUrl('x', pageUrl, shareTitle, shareDescription),
        color: 'text-white',
      },
      {
        label: 'Telegram',
        icon: Send,
        href: formatShareUrl('telegram', pageUrl, shareTitle, shareDescription),
        color: 'text-[#26A5E4]',
      },
    ],
    [pageUrl],
  );

  const handleCopyLink = async () => {
    if (!pageUrl) {
      return;
    }

    await navigator.clipboard.writeText(pageUrl);
    setCopyState('copied');
    window.setTimeout(() => setCopyState('idle'), 1800);
  };

  const handleNativeShare = async () => {
    if (!nativeShareAvailable || !pageUrl) {
      return;
    }

    await navigator.share({
      title: shareTitle,
      text: shareDescription,
      url: pageUrl,
    });
  };

  return (
    <div className="fixed bottom-6 left-4 z-50 flex flex-col items-start gap-3 sm:left-6">
      <motion.button
        type="button"
        onClick={() => setOpen((value) => !value)}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#1A1A1A]/95 px-4 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-2xl backdrop-blur-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
        aria-expanded={open}
        aria-controls="share-campaign-panel"
        aria-label="Open share campaign menu"
      >
        <Share2 className="h-4 w-4 text-[#D4AF37]" />
        Share Campaign
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="share-campaign-panel"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="w-[min(92vw,22rem)] rounded-2xl border border-[#D4AF37]/30 bg-[#1A1A1A]/95 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.55)] backdrop-blur-md"
          >
            <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#D4AF37]">Share this page</p>
            <p className="mt-1 text-sm text-white/80">Send the campaign preview through your preferred channel.</p>

            <div className="mt-4 grid grid-cols-2 gap-2">
              {channels.map((channel) => {
                const Icon = channel.icon;
                return (
                  <motion.a
                    key={channel.label}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#043927]/75 px-3 py-3 text-xs font-semibold text-white transition-colors hover:border-[#D4AF37]/50 hover:bg-[#043927]"
                  >
                    <Icon className={`h-4 w-4 ${channel.color}`} />
                    <span>{channel.label}</span>
                  </motion.a>
                );
              })}

              <motion.button
                type="button"
                onClick={handleCopyLink}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#043927]/75 px-3 py-3 text-xs font-semibold text-white transition-colors hover:border-[#D4AF37]/50 hover:bg-[#043927]"
              >
                <Copy className="h-4 w-4 text-[#D4AF37]" />
                <span>{copyState === 'copied' ? 'Copied' : 'Copy Link'}</span>
              </motion.button>

              {nativeShareAvailable ? (
                <motion.button
                  type="button"
                  onClick={handleNativeShare}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#043927]/75 px-3 py-3 text-xs font-semibold text-white transition-colors hover:border-[#D4AF37]/50 hover:bg-[#043927]"
                >
                  <Users className="h-4 w-4 text-[#D4AF37]" />
                  <span>Native Share</span>
                </motion.button>
              ) : null}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const CampaignQuickActions: React.FC = () => {
  const [open, setOpen] = useState(false);
  const whatsappUrl = CANDIDATE_INFO.contact.whatsapp;
  const phoneUrl = `tel:${CANDIDATE_INFO.contact.phone.replace(/\s+/g, '')}`;
  const mapsUrl = 'https://maps.google.com/?q=Ikeja+Club+Lagos';
  const emailUrl = `mailto:?subject=${encodeURIComponent('Campaign Office Enquiry - Engr. Tolulope Oredope (Bishop)')}&body=${encodeURIComponent('Hello Campaign Office,\n\nI would like to get in touch regarding the campaign.')}`;
  const flyerUrl = '/social-preview.webp';
  const vCardUrl = '/engr-tolulope-oredope-bishop.vcf';

  const actions: QuickAction[] = [
    {
      label: 'WhatsApp Campaign Office',
      icon: MessageCircle,
      href: whatsappUrl,
      external: true,
    },
    {
      label: 'Call Campaign Office',
      icon: Phone,
      href: phoneUrl,
      external: false,
    },
    {
      label: 'Google Maps',
      icon: MapPin,
      href: mapsUrl,
      external: true,
    },
    {
      label: 'Email Campaign Office',
      icon: Mail,
      href: emailUrl,
      external: false,
    },
    {
      label: 'Download Campaign Flyer',
      icon: Download,
      href: flyerUrl,
      external: false,
      download: true,
    },
    {
      label: 'Save Contact (vCard)',
      icon: FileText,
      href: vCardUrl,
      external: false,
      download: true,
    },
  ];

  return (
    <div className="fixed bottom-6 right-4 z-50 flex flex-col items-end gap-3 sm:right-6">
      <motion.button
        type="button"
        onClick={() => setOpen((value) => !value)}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#1A1A1A]/95 px-4 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-2xl backdrop-blur-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
        aria-expanded={open}
        aria-controls="quick-actions-panel"
        aria-label="Open quick actions menu"
      >
        <Link2 className="h-4 w-4 text-[#D4AF37]" />
        Quick Actions
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="quick-actions-panel"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="w-[min(92vw,24rem)] rounded-2xl border border-[#D4AF37]/30 bg-[#1A1A1A]/95 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.55)] backdrop-blur-md"
          >
            <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#D4AF37]">Campaign shortcuts</p>
            <p className="mt-1 text-sm text-white/80">Fast access to the main support actions.</p>

            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {actions.map((action) => {
                const Icon = action.icon;
                const baseClasses = 'flex items-center gap-2 rounded-xl border border-white/10 bg-[#043927]/75 px-3 py-3 text-xs font-semibold text-white transition-colors hover:border-[#D4AF37]/50 hover:bg-[#043927]';

                return action.download ? (
                  <motion.a
                    key={action.label}
                    href={action.href}
                    download
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className={baseClasses}
                  >
                    <Icon className="h-4 w-4 text-[#D4AF37]" />
                    <span>{action.label}</span>
                  </motion.a>
                ) : (
                  <motion.a
                    key={action.label}
                    href={action.href}
                    target={action.external ? '_blank' : undefined}
                    rel={action.external ? 'noopener noreferrer' : undefined}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className={baseClasses}
                  >
                    <Icon className="h-4 w-4 text-[#D4AF37]" />
                    <span>{action.label}</span>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};