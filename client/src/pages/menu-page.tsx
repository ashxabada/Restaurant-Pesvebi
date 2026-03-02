import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MenuItemData } from '@/lib/types';
import { useLanguage } from '@/hooks/use-language';
import { CATEGORY_ORDER } from '@/lib/constants';
import { LayoutGrid, List, Leaf, Star, Plus, Check, X, Info } from 'lucide-react';

interface MenuPageProps {
  menu: MenuItemData[];
  orderState: any;
}

export default function MenuPage({ menu, orderState }: MenuPageProps) {
  const { language, t } = useLanguage();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [selectedItem, setSelectedItem] = useState<MenuItemData | null>(null);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(menu.map(item => item.groupName)));
    return ['All', ...cats.sort((a, b) => {
      const indexA = CATEGORY_ORDER.indexOf(a.trim());
      const indexB = CATEGORY_ORDER.indexOf(b.trim());
      if (indexA === -1 && indexB === -1) return a.localeCompare(b);
      if (indexA === -1) return 1;
      if (indexB === -1) return -1;
      return indexA - indexB;
    })];
  }, [menu]);

  const filteredMenu = useMemo(() => {
    let items = menu.filter(item => item.isActive);
    if (activeFilters.includes('vegan')) items = items.filter(i => i.isVegan);
    if (activeFilters.includes('vegetarian')) items = items.filter(i => i.isVegetarian);
    if (activeFilters.includes('fasting')) items = items.filter(i => i.isFasting);
    if (activeFilters.includes('popular')) items = items.filter(i => i.isPopular);
    return items;
  }, [menu, activeFilters]);

  const groupedMenu = useMemo(() => {
    const groups: Record<string, MenuItemData[]> = {};
    filteredMenu.forEach(item => {
      if (!groups[item.groupName]) groups[item.groupName] = [];
      groups[item.groupName].push(item);
    });
    return Object.entries(groups).sort(([a], [b]) => {
      const indexA = CATEGORY_ORDER.indexOf(a.trim());
      const indexB = CATEGORY_ORDER.indexOf(b.trim());
      if (indexA === -1 && indexB === -1) return a.localeCompare(b);
      if (indexA === -1) return 1;
      if (indexB === -1) return -1;
      return indexA - indexB;
    });
  }, [filteredMenu]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const catId = entry.target.id.replace('category-', '');
            setActiveCategory(catId);
            const navBtn = document.getElementById(`nav-btn-${catId}`);
            if (navBtn) {
              navBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            }
          }
        });
      },
      { threshold: 0.1, rootMargin: '-20% 0px -70% 0px' }
    );

    const sections = document.querySelectorAll('[id^="category-"]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [groupedMenu]);

  const toggleFilter = (filter: string) => {
    setActiveFilters(prev =>
      prev.includes(filter) ? prev.filter(f => f !== filter) : [...prev, filter]
    );
  };

  const getCategoryName = (cat: string) => {
    if (cat === 'All') return t('all');
    const item = menu.find(i => i.groupName === cat);
    if (!item) return cat;
    if (language === 'en' && item.groupNameEn) return item.groupNameEn;
    if (language === 'ru' && item.groupNameRu) return item.groupNameRu;
    return cat;
  };

  const scrollToCategory = (cat: string) => {
    if (cat === 'All') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(`category-${cat}`);
    if (el) {
      const offset = 140;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-cream" data-testid="menu-page">
      <div className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b border-gold/10">
        <div className="flex items-center gap-2 px-4 py-3 overflow-x-auto no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              id={`nav-btn-${cat}`}
              onClick={() => scrollToCategory(cat)}
              data-testid={`button-category-${cat}`}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? 'bg-burgundy text-white shadow-md'
                  : 'bg-white/60 text-stone border border-gold/10'
              }`}
            >
              {getCategoryName(cat)}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 px-4 pb-3 overflow-x-auto no-scrollbar">
          <FilterButton
            label={t('vegan')}
            icon={<Leaf className="w-3.5 h-3.5" />}
            active={activeFilters.includes('vegan')}
            onClick={() => toggleFilter('vegan')}
          />
          <FilterButton
            label={t('vegetarian')}
            icon={<Leaf className="w-3.5 h-3.5" />}
            active={activeFilters.includes('vegetarian')}
            onClick={() => toggleFilter('vegetarian')}
          />
          <FilterButton
            label={t('fasting')}
            icon={<Star className="w-3.5 h-3.5" />}
            active={activeFilters.includes('fasting')}
            onClick={() => toggleFilter('fasting')}
          />
          <div className="ml-auto flex items-center gap-1 flex-shrink-0">
            <button
              onClick={() => setViewMode('list')}
              data-testid="button-view-list"
              className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-burgundy text-white' : 'text-stone/40'}`}
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              data-testid="button-view-grid"
              className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-burgundy text-white' : 'text-stone/40'}`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 pt-6 pb-32 max-w-5xl mx-auto">
        {groupedMenu.map(([category, items]) => (
          <div key={category} id={`category-${category}`} className="mb-12">
            <div className="flex items-center gap-4 mb-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold whitespace-nowrap">
                {getCategoryName(category)}
              </span>
              <div className="h-px w-full bg-gold/20" />
            </div>

            <div className={viewMode === 'grid' ? 'grid grid-cols-2 md:grid-cols-3 gap-4' : 'space-y-3'}>
              {items.map(item => (
                <MenuCard
                  key={item.id}
                  item={item}
                  viewMode={viewMode}
                  language={language!}
                  onAdd={() => {
                    const name = language === 'en' ? item.nameEn : language === 'ru' ? item.nameRu : item.nameKa;
                    orderState.addToOrder(item.id, name || item.nameKa, item.groupName);
                  }}
                  onSelect={() => setSelectedItem(item)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {selectedItem && (
          <ItemDetailModal
            item={selectedItem}
            language={language!}
            onClose={() => setSelectedItem(null)}
            onAdd={() => {
              const name = language === 'en' ? selectedItem.nameEn : language === 'ru' ? selectedItem.nameRu : selectedItem.nameKa;
              orderState.addToOrder(selectedItem.id, name || selectedItem.nameKa, selectedItem.groupName);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function FilterButton({ label, icon, active, onClick }: { label: string; icon: React.ReactNode; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition-all ${
        active
          ? 'bg-emerald-600 text-white shadow-sm'
          : 'bg-white/60 text-stone/60 border border-gold/10'
      }`}
    >
      {icon} {label}
    </button>
  );
}

function MenuCard({
  item,
  viewMode,
  language,
  onAdd,
  onSelect,
}: {
  item: MenuItemData;
  viewMode: 'grid' | 'list';
  language: string;
  onAdd: () => void;
  onSelect: () => void;
}) {
  const [justAdded, setJustAdded] = useState(false);

  const name = language === 'en' ? item.nameEn : language === 'ru' ? item.nameRu : item.nameKa;
  const desc = language === 'en' ? item.descriptionEn : language === 'ru' ? item.descriptionRu : item.descriptionKa;

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAdd();
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 800);
  };

  if (viewMode === 'grid') {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        onClick={onSelect}
        data-testid={`card-menu-item-${item.id}`}
        className="group bg-white rounded-2xl overflow-visible cursor-pointer border border-gold/5 shadow-sm"
      >
        {item.imageUrl && (
          <div className="aspect-square overflow-hidden rounded-t-2xl">
            <img
              src={item.imageUrl}
              alt={name || ''}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
        )}
        <div className="p-4 space-y-2">
          <h3 className="font-serif text-base text-charcoal leading-tight">{name || item.nameKa}</h3>
          {desc && <p className="text-xs text-stone/60 line-clamp-2">{desc}</p>}
          <div className="flex items-center justify-between mt-2">
            <span className="text-burgundy font-serif text-lg">{item.price} &#8382;</span>
            <div className="flex gap-1">
              {item.isVegan && <Leaf className="w-3.5 h-3.5 text-emerald-600" />}
              {item.isVegetarian && <Leaf className="w-3.5 h-3.5 text-green-600" />}
              {item.isFasting && <Star className="w-3.5 h-3.5 text-gold" />}
            </div>
          </div>
        </div>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleAdd}
          data-testid={`button-add-item-${item.id}`}
          className="absolute bottom-4 right-4 w-10 h-10 bg-burgundy text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all shadow-lg"
        >
          {justAdded ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
        </motion.button>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={onSelect}
      data-testid={`card-menu-item-${item.id}`}
      className="group bg-white rounded-2xl p-4 flex gap-4 cursor-pointer border border-gold/5 shadow-sm"
    >
      {item.imageUrl && (
        <div className="w-20 h-20 md:w-28 md:h-28 rounded-xl overflow-hidden flex-shrink-0">
          <img
            src={item.imageUrl}
            alt={name || ''}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      )}

      <div className="flex-1 min-w-0">
        <h3 className="font-serif text-lg md:text-xl text-charcoal leading-tight mb-1">{name || item.nameKa}</h3>
        {desc && <p className="text-xs text-stone/60 line-clamp-2 mb-2">{desc}</p>}
        <div className="flex items-center gap-2 flex-wrap">
          {item.isVegan && (
            <span className="flex items-center gap-1 text-emerald-600 text-[10px] font-bold uppercase tracking-widest">
              <Leaf className="w-3 h-3" /> Vegan
            </span>
          )}
          {item.isVegetarian && (
            <span className="flex items-center gap-1 text-green-600 text-[10px] font-bold uppercase tracking-widest">
              <Leaf className="w-3 h-3" /> Veg
            </span>
          )}
          {item.isFasting && (
            <span className="flex items-center gap-1 text-gold text-[10px] font-bold uppercase tracking-widest">
              <Star className="w-3 h-3" /> Fasting
            </span>
          )}
        </div>
      </div>

      <div className="text-right flex flex-col items-end gap-2 flex-shrink-0">
        <p className="text-burgundy font-serif text-xl md:text-2xl whitespace-nowrap">{item.price} &#8382;</p>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleAdd}
          data-testid={`button-add-item-${item.id}`}
          className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-colors ${
            justAdded ? 'bg-emerald-500 text-white' : 'bg-burgundy text-white'
          }`}
        >
          {justAdded ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
        </motion.button>
      </div>
    </motion.div>
  );
}

function ItemDetailModal({
  item,
  language,
  onClose,
  onAdd,
}: {
  item: MenuItemData;
  language: string;
  onClose: () => void;
  onAdd: () => void;
}) {
  const { t } = useLanguage();
  const name = language === 'en' ? item.nameEn : language === 'ru' ? item.nameRu : item.nameKa;
  const desc = language === 'en' ? item.descriptionEn : language === 'ru' ? item.descriptionRu : item.descriptionKa;

  let allergens: string[] = [];
  try {
    allergens = JSON.parse(item.allergens || '[]');
  } catch {
    allergens = [];
  }

  return (
    <div className="fixed inset-0 z-[200] flex items-end md:items-center justify-center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="relative bg-white rounded-t-[2rem] md:rounded-[2rem] w-full max-w-lg max-h-[90vh] overflow-y-auto"
        data-testid="modal-item-detail"
      >
        <button
          onClick={onClose}
          data-testid="button-close-detail"
          className="absolute top-4 right-4 w-10 h-10 bg-black/20 backdrop-blur-md rounded-full flex items-center justify-center text-white z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {item.imageUrl && (
          <div className="aspect-video overflow-hidden rounded-t-[2rem]">
            <img src={item.imageUrl} alt={name || ''} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        )}

        <div className="p-6 space-y-4">
          <h2 className="text-2xl font-serif text-burgundy">{name || item.nameKa}</h2>
          <p className="text-3xl font-serif text-burgundy">{item.price} &#8382;</p>

          {desc && <p className="text-stone leading-relaxed">{desc}</p>}

          <div className="flex items-center gap-3 flex-wrap">
            {item.isVegan && (
              <span className="flex items-center gap-1 text-emerald-600 text-xs font-bold uppercase tracking-widest">
                <Leaf className="w-4 h-4" /> Vegan
              </span>
            )}
            {item.isVegetarian && (
              <span className="flex items-center gap-1 text-green-600 text-xs font-bold uppercase tracking-widest">
                <Leaf className="w-4 h-4" /> Vegetarian
              </span>
            )}
            {item.isFasting && (
              <span className="flex items-center gap-1 text-gold text-xs font-bold uppercase tracking-widest">
                <Star className="w-4 h-4" /> Fasting
              </span>
            )}
          </div>

          {allergens.length > 0 && allergens[0] !== '' && (
            <div className="flex items-start gap-2 p-3 bg-amber-50 rounded-xl">
              <Info className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-amber-700 mb-1">{t('allergens')}</p>
                <p className="text-sm text-amber-800">{allergens.join(', ')}</p>
              </div>
            </div>
          )}

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              onAdd();
              onClose();
            }}
            data-testid="button-add-from-detail"
            className="w-full py-4 bg-burgundy text-white rounded-2xl text-lg font-medium shadow-lg"
          >
            {t('addToOrder')}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
