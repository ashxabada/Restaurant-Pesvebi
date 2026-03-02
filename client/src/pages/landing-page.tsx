import { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { SiteSettingsData } from '@/lib/types';
import { useLanguage } from '@/hooks/use-language';
import { Instagram, Facebook, MapPin, Phone, ChevronDown } from 'lucide-react';

interface LandingPageProps {
  settings: SiteSettingsData;
  onMenuClick: () => void;
}

export default function LandingPage({ settings, onMenuClick }: LandingPageProps) {
  const { language, t } = useLanguage();

  const restaurantName = settings[`restaurant_name_${language as 'ka' | 'en' | 'ru'}`] || 'Pesvebi';
  const ctaLabel = settings[`cta_label_${language as 'ka' | 'en' | 'ru'}`] || t('menu');
  const aboutText = settings[`about_text_${language as 'ka' | 'en' | 'ru'}`] || '';

  return (
    <div className="relative" data-testid="landing-page">
      <section className="relative h-screen w-full overflow-hidden">
        <img
          src={settings.hero_image_url}
          alt="Restaurant Hero"
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/70" />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="space-y-8"
          >
            <h1 className="text-6xl md:text-8xl font-serif text-white drop-shadow-lg tracking-tight">
              {restaurantName}
            </h1>
            <p className="text-white/70 text-lg md:text-xl font-light tracking-widest uppercase">
              Borjomi, Georgia
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onMenuClick}
              data-testid="button-view-menu"
              className="px-12 py-4 bg-burgundy text-white rounded-full text-xl font-medium shadow-2xl transition-colors"
            >
              {ctaLabel}
            </motion.button>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/70"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </section>

      <ReelsSection settings={settings} />

      <AboutSection aboutText={aboutText} />

      <section className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <ContactCard
            icon={<Instagram className="w-6 h-6" />}
            label={t('followUs')}
            value="Instagram"
            link={settings.instagram_url}
          />
          <ContactCard
            icon={<Facebook className="w-6 h-6" />}
            label={t('findUs')}
            value="Facebook"
            link={settings.facebook_url}
          />
          <ContactCard
            icon={<MapPin className="w-6 h-6" />}
            label={t('getDirections')}
            value="Borjomi, Georgia"
            link={settings.google_maps_url}
          />
          <ContactCard
            icon={<Phone className="w-6 h-6" />}
            label={t('callUs')}
            value={settings.phone_number}
            link={`tel:${settings.phone_number}`}
          />
        </div>
      </section>

      <footer className="py-12 px-6 text-center border-t border-gold/10 bg-cream">
        <p className="text-stone font-serif text-lg">{restaurantName}</p>
        <p className="text-stone/50 text-sm mt-2">&copy; {new Date().getFullYear()} &middot; Borjomi</p>
      </footer>
    </div>
  );
}

function AboutSection({ aboutText }: { aboutText: string }) {
  const { t } = useLanguage();
  const aboutRef = useRef(null);
  const isAboutInView = useInView(aboutRef, { once: true, amount: 0.3 });

  return (
    <section ref={aboutRef} className="py-24 px-6 max-w-4xl mx-auto text-center bg-cream">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isAboutInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="space-y-8"
      >
        <h2 className="text-4xl font-serif text-burgundy">{t('about')}</h2>
        <p className="text-xl text-stone leading-relaxed font-light italic">
          {aboutText}
        </p>
      </motion.div>
    </section>
  );
}

function ContactCard({ icon, label, value, link }: { icon: React.ReactNode; label: string; value: string; link: string }) {
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -5 }}
      data-testid={`link-contact-${label.toLowerCase().replace(/\s+/g, '-')}`}
      className="p-8 rounded-3xl border border-gold/20 flex flex-col items-center text-center gap-4 transition-colors bg-white"
    >
      <div className="w-12 h-12 rounded-full bg-burgundy/5 flex items-center justify-center text-burgundy">
        {icon}
      </div>
      <div>
        <p className="text-xs uppercase tracking-widest text-stone/60 font-bold mb-1">{label}</p>
        <p className="text-lg font-medium text-charcoal">{value}</p>
      </div>
    </motion.a>
  );
}

function ReelsSection({ settings }: { settings: SiteSettingsData }) {
  const { language } = useLanguage();
  if (!settings.reel_1_url && !settings.reel_2_url) return null;

  const restaurantName = settings[`restaurant_name_${language as 'ka' | 'en' | 'ru'}`] || 'Pesvebi';
  const reelsSubtitle = settings[`reels_subtitle_${language as 'ka' | 'en' | 'ru'}`] || '';

  return (
    <section className="py-24 bg-charcoal flex flex-col items-center gap-16 px-4">
      <div className="text-center space-y-4 mb-8">
        <h2 className="text-4xl md:text-5xl font-serif text-white">{restaurantName}</h2>
        {reelsSubtitle && <p className="text-white/60 font-serif italic text-xl">{reelsSubtitle}</p>}
      </div>

      {settings.reel_1_url && <ReelPlayer src={settings.reel_1_url} forceVideo />}
      {settings.reel_2_url && <ReelPlayer src={settings.reel_2_url} forceVideo />}
    </section>
  );
}

function ReelPlayer({ src, forceVideo }: { src: string; forceVideo?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const isInView = useInView(ref, { margin: "-20% 0px -20% 0px" } as any);

  useEffect(() => {
    if (!ref.current) return;
    if (isInView) {
      ref.current.play().catch(() => {});
    } else {
      ref.current.pause();
    }
  }, [isInView]);

  const isVideo = forceVideo || /\.(mp4|webm|ogg|mov)$/i.test(src) || src.includes('/uploads/');

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8 }}
      className="w-full max-w-md aspect-[9/16] bg-black rounded-[2.5rem] overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.3)] border-4 border-white/5 relative"
    >
      {isVideo ? (
        <video
          ref={ref}
          src={src}
          className="w-full h-full object-cover"
          loop
          muted
          autoPlay
          playsInline
        />
      ) : (
        <img src={src} className="w-full h-full object-cover" alt="Reel" referrerPolicy="no-referrer" />
      )}
    </motion.div>
  );
}
