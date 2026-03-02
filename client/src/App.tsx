import { useState, useEffect, Suspense, lazy } from 'react';
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider, useLanguage } from '@/hooks/use-language';
import { useOrder } from '@/hooks/use-order';
import { MenuItemData, SiteSettingsData } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Utensils, ClipboardList, Globe, User } from 'lucide-react';
import LandingPage from '@/pages/landing-page';
import MenuPage from '@/pages/menu-page';
import OrderPage from '@/pages/order-page';

const AdminPanel = lazy(() => import('@/pages/admin-panel'));

function AppContent() {
  const { language, setLanguage, t } = useLanguage();
  const orderState = useOrder();
  const [activeTab, setActiveTab] = useState<'home' | 'menu' | 'order' | 'admin'>('home');
  const [menu, setMenu] = useState<MenuItemData[]>([]);
  const [settings, setSettings] = useState<SiteSettingsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  const fetchData = async () => {
    try {
      const [menuRes, settingsRes, authRes] = await Promise.all([
        fetch('/api/menu', { credentials: 'include' }),
        fetch('/api/settings', { credentials: 'include' }),
        fetch('/api/auth/check', { credentials: 'include' }),
      ]);
      const menuData = await menuRes.json();
      const settingsData = await settingsRes.json();
      const authData = await authRes.json();
      setMenu(menuData);
      setSettings(settingsData);
      setIsAdmin(authData.authenticated);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const refreshMenu = async () => {
    const res = await fetch('/api/menu', { credentials: 'include' });
    const data = await res.json();
    setMenu(data);
  };

  if (!language) {
    return (
      <div className="fixed inset-0 bg-cream flex flex-col items-center justify-center p-6 z-[9999]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-8"
        >
          <div className="space-y-2">
            <h1 className="text-5xl md:text-6xl font-serif text-burgundy" data-testid="text-app-title">Pesvebi</h1>
            <p className="text-stone/60 text-sm tracking-widest uppercase">Borjomi, Georgia</p>
          </div>
          <div className="space-y-4 w-full max-w-xs">
            <button
              onClick={() => setLanguage('ka')}
              data-testid="button-lang-ka"
              className="w-full py-4 bg-white border border-gold/30 rounded-2xl text-lg font-medium transition-all flex items-center justify-center gap-3 shadow-sm"
            >
              <span className="text-sm font-bold text-burgundy/60 uppercase tracking-widest">GE</span>
              <span className="font-serif">&#x10E5;&#x10D0;&#x10E0;&#x10D7;&#x10E3;&#x10DA;&#x10D8;</span>
            </button>
            <button
              onClick={() => setLanguage('en')}
              data-testid="button-lang-en"
              className="w-full py-4 bg-white border border-gold/30 rounded-2xl text-lg font-medium transition-all flex items-center justify-center gap-3 shadow-sm"
            >
              <span className="text-sm font-bold text-burgundy/60 uppercase tracking-widest">EN</span>
              <span>English</span>
            </button>
            <button
              onClick={() => setLanguage('ru')}
              data-testid="button-lang-ru"
              className="w-full py-4 bg-white border border-gold/30 rounded-2xl text-lg font-medium transition-all flex items-center justify-center gap-3 shadow-sm"
            >
              <span className="text-sm font-bold text-burgundy/60 uppercase tracking-widest">RU</span>
              <span>&#x0420;&#x0443;&#x0441;&#x0441;&#x043A;&#x0438;&#x0439;</span>
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (loading || !settings) {
    return (
      <div className="fixed inset-0 bg-cream flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-burgundy border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24 bg-cream">
      <div className="fixed top-4 left-4 right-4 z-50 flex justify-between pointer-events-none">
        <button
          onClick={() => {
            setActiveTab('admin');
            if (activeTab === 'admin') fetchData();
          }}
          data-testid="button-admin"
          className={`w-10 h-10 glass rounded-full flex items-center justify-center shadow-md transition-transform pointer-events-auto ${
            activeTab === 'admin' ? 'bg-burgundy text-white' : isAdmin ? 'bg-gold/20 text-burgundy' : 'text-burgundy'
          }`}
        >
          <User className="w-5 h-5" />
        </button>

        <button
          onClick={() => {
            const langs: ('ka' | 'en' | 'ru')[] = ['ka', 'en', 'ru'];
            const nextIdx = (langs.indexOf(language) + 1) % 3;
            setLanguage(langs[nextIdx]);
          }}
          data-testid="button-change-language"
          className="w-10 h-10 glass rounded-full flex items-center justify-center shadow-md transition-transform pointer-events-auto"
        >
          <Globe className="w-5 h-5 text-burgundy" />
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'home' && (
          <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <LandingPage settings={settings} onMenuClick={() => setActiveTab('menu')} />
          </motion.div>
        )}
        {activeTab === 'menu' && (
          <motion.div key="menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <MenuPage menu={menu} orderState={orderState} isAdmin={isAdmin} onRefreshMenu={refreshMenu} />
          </motion.div>
        )}
        {activeTab === 'order' && (
          <motion.div key="order" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <OrderPage orderState={orderState} />
          </motion.div>
        )}
        {activeTab === 'admin' && (
          <motion.div key="admin" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Suspense fallback={<div className="flex items-center justify-center h-screen bg-cream"><p className="text-stone">Loading Admin...</p></div>}>
              <AdminPanel
                onBack={() => { setActiveTab('home'); fetchData(); }}
                onViewMenu={() => { setActiveTab('menu'); fetchData(); }}
                onViewLanding={() => { setActiveTab('home'); fetchData(); }}
                onAuthChange={(auth) => setIsAdmin(auth)}
              />
            </Suspense>
          </motion.div>
        )}
      </AnimatePresence>

      {activeTab !== 'admin' && (
        <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md glass rounded-full p-2 flex justify-between items-center shadow-xl z-50" data-testid="nav-bottom">
          <button
            onClick={() => setActiveTab('home')}
            data-testid="button-nav-home"
            className={`flex-1 py-3 rounded-full flex flex-col items-center gap-1 transition-colors ${activeTab === 'home' ? 'bg-burgundy text-white' : 'text-stone'}`}
          >
            <Home className="w-5 h-5" />
            <span className="text-[10px] uppercase tracking-widest font-medium">{t('home')}</span>
          </button>
          <button
            onClick={() => setActiveTab('menu')}
            data-testid="button-nav-menu"
            className={`flex-1 py-3 rounded-full flex flex-col items-center gap-1 transition-colors ${activeTab === 'menu' ? 'bg-burgundy text-white' : 'text-stone'}`}
          >
            <Utensils className="w-5 h-5" />
            <span className="text-[10px] uppercase tracking-widest font-medium">{t('menu')}</span>
          </button>
          <button
            onClick={() => setActiveTab('order')}
            data-testid="button-nav-order"
            className={`flex-1 py-3 rounded-full flex flex-col items-center gap-1 transition-colors ${activeTab === 'order' ? 'bg-burgundy text-white' : 'text-stone'}`}
          >
            <div className="relative">
              <ClipboardList className="w-5 h-5" />
              {orderState.order.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-gold text-white text-[10px] rounded-full flex items-center justify-center font-bold" data-testid="text-order-count">
                  {orderState.order.reduce((acc: number, item: any) => acc + item.quantity, 0)}
                </span>
              )}
            </div>
            <span className="text-[10px] uppercase tracking-widest font-medium">{t('myOrder')}</span>
          </button>
        </nav>
      )}
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <LanguageProvider>
          <Toaster />
          <AppContent />
        </LanguageProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
