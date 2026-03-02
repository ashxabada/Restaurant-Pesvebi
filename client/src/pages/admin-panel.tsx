import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/hooks/use-language';
import { MenuItemData, SiteSettingsData } from '@/lib/types';
import {
  Utensils, Settings, LogOut, Plus, Trash2, Save, X,
  Check, Home, Image as ImageIcon, Upload, ArrowLeft, Eye
} from 'lucide-react';
import { apiRequest } from '@/lib/queryClient';

export default function AdminPanel({ onBack, onViewMenu, onViewLanding, onAuthChange }: {
  onBack?: () => void;
  onViewMenu?: () => void;
  onViewLanding?: () => void;
  onAuthChange?: (auth: boolean) => void;
}) {
  const { t } = useLanguage();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'menu' | 'landing' | 'settings'>('menu');
  const [menuItems, setMenuItems] = useState<Partial<MenuItemData>[]>([]);
  const [localSettings, setLocalSettings] = useState<Record<string, string>>({});
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const fetchMenu = async () => {
    const res = await fetch('/api/menu', { credentials: 'include' });
    const data = await res.json();
    setMenuItems(data);
  };

  const fetchSettings = async () => {
    const res = await fetch('/api/settings', { credentials: 'include' });
    const data = await res.json();
    setLocalSettings(data);
  };

  useEffect(() => {
    fetch('/api/auth/check', { credentials: 'include' })
      .then(res => res.json())
      .then(data => {
        setIsAuthenticated(data.authenticated);
        if (data.authenticated) {
          onAuthChange?.(true);
          fetchMenu();
          fetchSettings();
        }
      });
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
        credentials: 'include',
      });
      if (res.ok) {
        setIsAuthenticated(true);
        setError('');
        onAuthChange?.(true);
        fetchMenu();
        fetchSettings();
      } else {
        setError('Invalid password');
      }
    } catch {
      setError('Login failed');
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    setIsAuthenticated(false);
    onAuthChange?.(false);
  };

  const handleSaveItem = async (item: Partial<MenuItemData>) => {
    setSaving(true);
    try {
      if (item.id) {
        await apiRequest('PUT', `/api/menu/${item.id}`, item);
      } else {
        await apiRequest('POST', '/api/menu', item);
      }
      await fetchMenu();
    } catch (err) {
      console.error('Save failed:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteItem = async (id: number) => {
    await apiRequest('DELETE', `/api/menu/${id}`);
    await fetchMenu();
  };

  const handleSaveSettings = async () => {
    setSaving(true);
    try {
      await apiRequest('POST', '/api/settings', localSettings);
      await fetchSettings();
    } catch (err) {
      console.error('Save settings failed:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveSettingsWithData = async (data: Record<string, string>) => {
    setSaving(true);
    try {
      await apiRequest('POST', '/api/settings', data);
      setLocalSettings(data);
      await fetchSettings();
    } catch (err) {
      console.error('Save settings failed:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.[0]) return;
    const formData = new FormData();
    formData.append('file', e.target.files[0]);

    const res = await fetch('/api/upload', {
      method: 'POST',
      body: formData,
      credentials: 'include',
    });

    if (res.ok) {
      const data = await res.json();
      return data.url;
    }
    return null;
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center p-6" data-testid="admin-login">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-3xl shadow-lg max-w-sm w-full space-y-6 border border-gold/10"
        >
          <div className="text-center">
            <h1 className="text-3xl font-serif text-burgundy mb-2">{t('adminLogin')}</h1>
            <p className="text-stone/60 text-sm">Restaurant Pesvebi</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder={t('password')}
              data-testid="input-admin-password"
              className="w-full px-4 py-3 bg-cream rounded-xl border border-gold/10 focus:outline-none focus:ring-2 focus:ring-burgundy/20"
            />
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            <button
              type="submit"
              data-testid="button-admin-login"
              className="w-full py-3 bg-burgundy text-white rounded-xl font-medium"
            >
              {t('login')}
            </button>
          </form>

          {onBack && (
            <button
              onClick={onBack}
              className="w-full py-3 text-stone/60 text-sm flex items-center justify-center gap-2"
            >
              <Home className="w-4 h-4" /> {t('home')}
            </button>
          )}
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream" data-testid="admin-panel">
      <div className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b border-gold/10 p-3 md:p-4">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <div className="flex items-center gap-2">
            {onBack && (
              <button onClick={onBack} className="p-2 text-stone/60" data-testid="button-admin-back">
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <h1 className="text-lg md:text-xl font-serif text-burgundy">Admin</h1>
          </div>

          <div className="flex items-center gap-1 md:gap-2">
            {onViewLanding && (
              <button
                onClick={onViewLanding}
                data-testid="button-admin-view-landing"
                title="View Landing Page"
                className="px-2 md:px-3 py-2 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-wider transition-all text-stone/60 hover:text-burgundy hover:bg-burgundy/5 flex items-center gap-1"
              >
                <Eye className="w-4 h-4" />
                <span className="hidden md:inline">Landing</span>
              </button>
            )}
            {onViewMenu && (
              <button
                onClick={onViewMenu}
                data-testid="button-admin-view-menu"
                title="View Guest Menu"
                className="px-2 md:px-3 py-2 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-wider transition-all text-stone/60 hover:text-burgundy hover:bg-burgundy/5 flex items-center gap-1"
              >
                <Eye className="w-4 h-4" />
                <span className="hidden md:inline">Menu</span>
              </button>
            )}
            <div className="w-px h-5 bg-gold/20 mx-1 hidden md:block" />
            <button
              onClick={() => setActiveTab('menu')}
              data-testid="button-admin-tab-menu"
              className={`px-2 md:px-4 py-2 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-wider md:tracking-widest transition-all ${
                activeTab === 'menu' ? 'bg-burgundy text-white' : 'text-stone/60'
              }`}
            >
              <Utensils className="w-4 h-4 inline md:mr-1" />
              <span className="hidden md:inline">{t('menu')}</span>
            </button>
            <button
              onClick={() => setActiveTab('landing')}
              data-testid="button-admin-tab-landing"
              className={`px-2 md:px-4 py-2 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-wider md:tracking-widest transition-all ${
                activeTab === 'landing' ? 'bg-burgundy text-white' : 'text-stone/60'
              }`}
            >
              <ImageIcon className="w-4 h-4 inline md:mr-1" />
              <span className="hidden md:inline">Landing</span>
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              data-testid="button-admin-tab-settings"
              className={`px-2 md:px-4 py-2 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-wider md:tracking-widest transition-all ${
                activeTab === 'settings' ? 'bg-burgundy text-white' : 'text-stone/60'
              }`}
            >
              <Settings className="w-4 h-4 inline md:mr-1" />
              <span className="hidden md:inline">{t('settings')}</span>
            </button>
            <button
              onClick={handleLogout}
              data-testid="button-admin-logout"
              className="p-2 text-stone/40 hover:text-red-500 transition-colors"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-3 md:p-4 pb-32">
        {activeTab === 'menu' && (
          <MenuManager
            items={menuItems}
            onSave={handleSaveItem}
            onDelete={handleDeleteItem}
            onRefresh={fetchMenu}
            onImageUpload={handleImageUpload}
            saving={saving}
          />
        )}
        {activeTab === 'landing' && (
          <LandingManager
            settings={localSettings}
            onChange={setLocalSettings}
            onSave={handleSaveSettings}
            onImageUpload={handleImageUpload}
            onSaveWithData={handleSaveSettingsWithData}
            saving={saving}
          />
        )}
        {activeTab === 'settings' && (
          <SettingsManager
            settings={localSettings}
            onChange={setLocalSettings}
            onSave={handleSaveSettings}
            saving={saving}
          />
        )}
      </div>
    </div>
  );
}

function MenuManager({
  items,
  onSave,
  onDelete,
  onRefresh,
  onImageUpload,
  saving,
}: {
  items: Partial<MenuItemData>[];
  onSave: (item: Partial<MenuItemData>) => void;
  onDelete: (id: number) => void;
  onRefresh: () => void;
  onImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => Promise<string | null>;
  saving: boolean;
}) {
  const { t } = useLanguage();
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<Partial<MenuItemData>>({});
  const [addingNew, setAddingNew] = useState(false);

  const startEdit = (item: Partial<MenuItemData>) => {
    setEditingId(item.id || null);
    setEditForm({ ...item });
  };

  const startAdd = () => {
    setAddingNew(true);
    setEditForm({
      groupName: '', groupNameEn: '', groupNameRu: '',
      nameKa: '', nameEn: '', nameRu: '',
      price: 0,
      descriptionKa: '', descriptionEn: '', descriptionRu: '',
      isVegan: false, isVegetarian: false, isFasting: false,
      isPopular: false, isActive: true,
      allergens: '[]', imageUrl: '', displayOrder: 0
    });
  };

  const handleSave = () => {
    onSave(editForm);
    setEditingId(null);
    setAddingNew(false);
  };

  const handleCancel = () => {
    setEditingId(null);
    setAddingNew(false);
  };

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl md:text-2xl font-serif text-burgundy">Menu ({items.length})</h2>
        <button
          onClick={startAdd}
          data-testid="button-add-menu-item"
          className="px-3 md:px-4 py-2 bg-burgundy text-white rounded-xl text-sm font-medium flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> {t('addDish')}
        </button>
      </div>

      {addingNew && (
        <MenuItemForm
          item={editForm}
          onChange={setEditForm}
          onSave={handleSave}
          onCancel={handleCancel}
          onImageUpload={onImageUpload}
          saving={saving}
        />
      )}

      <div className="space-y-2 md:space-y-3">
        {items.map(item => (
          <div key={item.id}>
            {editingId === item.id ? (
              <MenuItemForm
                item={editForm}
                onChange={setEditForm}
                onSave={handleSave}
                onCancel={handleCancel}
                onImageUpload={onImageUpload}
                saving={saving}
              />
            ) : (
              <div
                data-testid={`admin-menu-item-${item.id}`}
                className="bg-white p-3 md:p-4 rounded-2xl border border-gold/5 flex items-center gap-3 md:gap-4"
              >
                {item.imageUrl && (
                  <img src={item.imageUrl} alt="" className="w-10 h-10 md:w-12 md:h-12 rounded-lg object-cover flex-shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-charcoal truncate text-sm md:text-base">{item.nameKa}</p>
                  <p className="text-xs text-stone/60 truncate">{item.groupName} &middot; {item.price} GEL</p>
                </div>
                <div className="flex items-center gap-1 md:gap-2 flex-shrink-0">
                  <span className={`w-2 h-2 rounded-full ${item.isActive ? 'bg-emerald-500' : 'bg-stone/30'}`} />
                  <button onClick={() => startEdit(item)} className="p-2 text-stone/40 hover:text-burgundy transition-colors">
                    <Settings className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => item.id && onDelete(item.id)}
                    className="p-2 text-stone/40 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function MenuItemForm({
  item,
  onChange,
  onSave,
  onCancel,
  onImageUpload,
  saving,
}: {
  item: Partial<MenuItemData>;
  onChange: (item: Partial<MenuItemData>) => void;
  onSave: () => void;
  onCancel: () => void;
  onImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => Promise<string | null>;
  saving: boolean;
}) {
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploading(true);
    const url = await onImageUpload(e);
    if (url) {
      onChange({ ...item, imageUrl: url });
    }
    setUploading(false);
  };

  return (
    <div className="bg-white p-4 md:p-6 rounded-2xl border border-gold/10 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
        <AdminInput label="Category (KA)" value={item.groupName || ''} onChange={v => onChange({ ...item, groupName: v })} />
        <AdminInput label="Category (EN)" value={item.groupNameEn || ''} onChange={v => onChange({ ...item, groupNameEn: v })} />
        <AdminInput label="Category (RU)" value={item.groupNameRu || ''} onChange={v => onChange({ ...item, groupNameRu: v })} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
        <AdminInput label="Name (KA)" value={item.nameKa || ''} onChange={v => onChange({ ...item, nameKa: v })} />
        <AdminInput label="Name (EN)" value={item.nameEn || ''} onChange={v => onChange({ ...item, nameEn: v })} />
        <AdminInput label="Name (RU)" value={item.nameRu || ''} onChange={v => onChange({ ...item, nameRu: v })} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
        <AdminInput label="Description (KA)" value={item.descriptionKa || ''} onChange={v => onChange({ ...item, descriptionKa: v })} />
        <AdminInput label="Description (EN)" value={item.descriptionEn || ''} onChange={v => onChange({ ...item, descriptionEn: v })} />
        <AdminInput label="Description (RU)" value={item.descriptionRu || ''} onChange={v => onChange({ ...item, descriptionRu: v })} />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        <AdminInput label="Price" value={String(item.price || 0)} onChange={v => onChange({ ...item, price: parseFloat(v) || 0 })} type="number" />
        <AdminInput label="Display Order" value={String(item.displayOrder || 0)} onChange={v => onChange({ ...item, displayOrder: parseInt(v) || 0 })} type="number" />
        <AdminInput label="Image URL" value={item.imageUrl || ''} onChange={v => onChange({ ...item, imageUrl: v })} />
        <AdminInput label="Allergens (JSON)" value={item.allergens || '[]'} onChange={v => onChange({ ...item, allergens: v })} />
      </div>
      <div className="flex items-center gap-2 md:gap-4 flex-wrap">
        <AdminToggle label="Vegan" active={!!item.isVegan} onClick={() => onChange({ ...item, isVegan: !item.isVegan })} />
        <AdminToggle label="Vegetarian" active={!!item.isVegetarian} onClick={() => onChange({ ...item, isVegetarian: !item.isVegetarian })} />
        <AdminToggle label="Fasting" active={!!item.isFasting} onClick={() => onChange({ ...item, isFasting: !item.isFasting })} />
        <AdminToggle label="Popular" active={!!item.isPopular} onClick={() => onChange({ ...item, isPopular: !item.isPopular })} />
        <AdminToggle label="Active" active={item.isActive !== false} onClick={() => onChange({ ...item, isActive: !item.isActive })} />
      </div>
      {item.imageUrl && (
        <img src={item.imageUrl} alt="Preview" className="w-20 h-20 rounded-lg object-cover" />
      )}
      <div className="flex items-center gap-2">
        <label className={`px-3 md:px-4 py-2 bg-cream rounded-xl border border-gold/10 cursor-pointer text-sm text-stone/60 flex items-center gap-2 ${uploading ? 'opacity-50' : ''}`}>
          <Upload className="w-4 h-4" /> {uploading ? '...' : 'Upload'}
          <input type="file" accept="image/*,video/*" className="hidden" onChange={handleUpload} disabled={uploading} />
        </label>
      </div>
      <div className="flex items-center gap-3 pt-2">
        <button onClick={onSave} disabled={saving} className="px-4 md:px-6 py-2 bg-burgundy text-white rounded-xl text-sm font-medium flex items-center gap-2 disabled:opacity-50">
          <Save className="w-4 h-4" /> {saving ? '...' : 'Save'}
        </button>
        <button onClick={onCancel} className="px-4 md:px-6 py-2 text-stone/60 rounded-xl text-sm font-medium flex items-center gap-2">
          <X className="w-4 h-4" /> Cancel
        </button>
      </div>
    </div>
  );
}

function LandingManager({
  settings,
  onChange,
  onSave,
  onImageUpload,
  onSaveWithData,
  saving,
}: {
  settings: Record<string, string>;
  onChange: (s: Record<string, string>) => void;
  onSave: () => void;
  onImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => Promise<string | null>;
  onSaveWithData: (data: Record<string, string>) => void;
  saving: boolean;
}) {
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>, key: string) => {
    setUploading(true);
    const url = await onImageUpload(e);
    if (url) {
      const updated = { ...settings, [key]: url };
      onChange(updated);
      onSaveWithData(updated);
    }
    setUploading(false);
  };

  return (
    <div className="space-y-6 md:space-y-8">
      <h2 className="text-xl md:text-2xl font-serif text-burgundy">Landing Page</h2>

      <div className="bg-white p-4 md:p-6 rounded-2xl border border-gold/10 space-y-4">
        <h3 className="font-bold text-sm uppercase tracking-widest text-stone/40">Hero Image</h3>
        <AdminInput label="Hero Image URL" value={settings.hero_image_url || ''} onChange={v => onChange({ ...settings, hero_image_url: v })} />
        {settings.hero_image_url && (
          <img src={settings.hero_image_url} alt="Hero preview" className="w-full max-w-md rounded-xl object-cover h-48" />
        )}
        <label className={`inline-flex px-3 md:px-4 py-2 bg-cream rounded-xl border border-gold/10 cursor-pointer text-sm text-stone/60 items-center gap-2 ${uploading ? 'opacity-50' : ''}`} data-testid="button-upload-hero">
          <Upload className="w-4 h-4" /> {uploading ? '...' : 'Upload Hero Image'}
          <input type="file" accept="image/*" className="hidden" onChange={e => handleUpload(e, 'hero_image_url')} disabled={uploading} />
        </label>
      </div>

      <div className="bg-white p-4 md:p-6 rounded-2xl border border-gold/10 space-y-4">
        <h3 className="font-bold text-sm uppercase tracking-widest text-stone/40">Restaurant Name</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
          <AdminInput label="Name (KA)" value={settings.restaurant_name_ka || ''} onChange={v => onChange({ ...settings, restaurant_name_ka: v })} />
          <AdminInput label="Name (EN)" value={settings.restaurant_name_en || ''} onChange={v => onChange({ ...settings, restaurant_name_en: v })} />
          <AdminInput label="Name (RU)" value={settings.restaurant_name_ru || ''} onChange={v => onChange({ ...settings, restaurant_name_ru: v })} />
        </div>
      </div>

      <div className="bg-white p-4 md:p-6 rounded-2xl border border-gold/10 space-y-4">
        <h3 className="font-bold text-sm uppercase tracking-widest text-stone/40">CTA Button</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
          <AdminInput label="CTA (KA)" value={settings.cta_label_ka || ''} onChange={v => onChange({ ...settings, cta_label_ka: v })} />
          <AdminInput label="CTA (EN)" value={settings.cta_label_en || ''} onChange={v => onChange({ ...settings, cta_label_en: v })} />
          <AdminInput label="CTA (RU)" value={settings.cta_label_ru || ''} onChange={v => onChange({ ...settings, cta_label_ru: v })} />
        </div>
      </div>

      <div className="bg-white p-4 md:p-6 rounded-2xl border border-gold/10 space-y-4">
        <h3 className="font-bold text-sm uppercase tracking-widest text-stone/40">About Text</h3>
        <div className="grid grid-cols-1 gap-3 md:gap-4">
          <AdminTextarea label="About (KA)" value={settings.about_text_ka || ''} onChange={v => onChange({ ...settings, about_text_ka: v })} />
          <AdminTextarea label="About (EN)" value={settings.about_text_en || ''} onChange={v => onChange({ ...settings, about_text_en: v })} />
          <AdminTextarea label="About (RU)" value={settings.about_text_ru || ''} onChange={v => onChange({ ...settings, about_text_ru: v })} />
        </div>
      </div>

      <div className="bg-white p-4 md:p-6 rounded-2xl border border-gold/10 space-y-4">
        <h3 className="font-bold text-sm uppercase tracking-widest text-stone/40">Reels / Videos</h3>
        <div className="space-y-4">
          <AdminInput label="Reel 1 URL" value={settings.reel_1_url || ''} onChange={v => onChange({ ...settings, reel_1_url: v })} />
          {settings.reel_1_url && (
            <video src={settings.reel_1_url} className="w-full max-w-xs rounded-xl h-48 object-cover" controls muted />
          )}
          <label className={`inline-flex px-3 md:px-4 py-2 bg-cream rounded-xl border border-gold/10 cursor-pointer text-sm text-stone/60 items-center gap-2 ${uploading ? 'opacity-50' : ''}`} data-testid="button-upload-reel1">
            <Upload className="w-4 h-4" /> {uploading ? '...' : 'Upload Video 1'}
            <input type="file" accept="video/*" className="hidden" onChange={e => handleUpload(e, 'reel_1_url')} disabled={uploading} />
          </label>
        </div>
        <div className="space-y-4">
          <AdminInput label="Reel 2 URL" value={settings.reel_2_url || ''} onChange={v => onChange({ ...settings, reel_2_url: v })} />
          {settings.reel_2_url && (
            <video src={settings.reel_2_url} className="w-full max-w-xs rounded-xl h-48 object-cover" controls muted />
          )}
          <label className={`inline-flex px-3 md:px-4 py-2 bg-cream rounded-xl border border-gold/10 cursor-pointer text-sm text-stone/60 items-center gap-2 ${uploading ? 'opacity-50' : ''}`} data-testid="button-upload-reel2">
            <Upload className="w-4 h-4" /> {uploading ? '...' : 'Upload Video 2'}
            <input type="file" accept="video/*" className="hidden" onChange={e => handleUpload(e, 'reel_2_url')} disabled={uploading} />
          </label>
        </div>
      </div>

      <div className="bg-white p-4 md:p-6 rounded-2xl border border-gold/10 space-y-4">
        <h3 className="font-bold text-sm uppercase tracking-widest text-stone/40">Reels Subtitle Text</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
          <AdminInput label="Subtitle (KA)" value={settings.reels_subtitle_ka || ''} onChange={v => onChange({ ...settings, reels_subtitle_ka: v })} />
          <AdminInput label="Subtitle (EN)" value={settings.reels_subtitle_en || ''} onChange={v => onChange({ ...settings, reels_subtitle_en: v })} />
          <AdminInput label="Subtitle (RU)" value={settings.reels_subtitle_ru || ''} onChange={v => onChange({ ...settings, reels_subtitle_ru: v })} />
        </div>
      </div>

      <button
        onClick={onSave}
        disabled={saving}
        className="w-full md:w-auto px-8 py-3 bg-burgundy text-white rounded-xl font-medium flex items-center justify-center gap-2 disabled:opacity-50"
      >
        <Save className="w-5 h-5" /> {saving ? 'Saving...' : 'Save All Settings'}
      </button>
    </div>
  );
}

function SettingsManager({
  settings,
  onChange,
  onSave,
  saving,
}: {
  settings: Record<string, string>;
  onChange: (s: Record<string, string>) => void;
  onSave: () => void;
  saving: boolean;
}) {
  return (
    <div className="space-y-6 md:space-y-8">
      <h2 className="text-xl md:text-2xl font-serif text-burgundy">Settings</h2>

      <div className="bg-white p-4 md:p-6 rounded-2xl border border-gold/10 space-y-4">
        <h3 className="font-bold text-sm uppercase tracking-widest text-stone/40">Social & Contact</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          <AdminInput label="Instagram URL" value={settings.instagram_url || ''} onChange={v => onChange({ ...settings, instagram_url: v })} />
          <AdminInput label="Facebook URL" value={settings.facebook_url || ''} onChange={v => onChange({ ...settings, facebook_url: v })} />
          <AdminInput label="Google Maps URL" value={settings.google_maps_url || ''} onChange={v => onChange({ ...settings, google_maps_url: v })} />
          <AdminInput label="Phone Number" value={settings.phone_number || ''} onChange={v => onChange({ ...settings, phone_number: v })} />
        </div>
      </div>

      <div className="bg-white p-4 md:p-6 rounded-2xl border border-gold/10 space-y-4">
        <h3 className="font-bold text-sm uppercase tracking-widest text-stone/40">SEO</h3>
        <AdminInput label="SEO Title" value={settings.seo_title || ''} onChange={v => onChange({ ...settings, seo_title: v })} />
        <AdminInput label="SEO Description" value={settings.seo_description || ''} onChange={v => onChange({ ...settings, seo_description: v })} />
        <AdminInput label="SEO Keywords" value={settings.seo_keywords || ''} onChange={v => onChange({ ...settings, seo_keywords: v })} />
      </div>

      <button
        onClick={onSave}
        disabled={saving}
        className="w-full md:w-auto px-8 py-3 bg-burgundy text-white rounded-xl font-medium flex items-center justify-center gap-2 disabled:opacity-50"
      >
        <Save className="w-5 h-5" /> {saving ? 'Saving...' : 'Save Settings'}
      </button>
    </div>
  );
}

function AdminInput({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (v: string) => void; type?: string }) {
  return (
    <div className="space-y-1">
      <label className="text-xs font-bold uppercase tracking-widest text-stone/40 px-1">{label}</label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full px-3 md:px-4 py-2.5 md:py-3 bg-cream rounded-xl border border-gold/10 focus:outline-none focus:ring-2 focus:ring-burgundy/20 text-sm md:text-base"
      />
    </div>
  );
}

function AdminTextarea({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="space-y-1">
      <label className="text-xs font-bold uppercase tracking-widest text-stone/40 px-1">{label}</label>
      <textarea
        value={value}
        onChange={e => onChange(e.target.value)}
        rows={3}
        className="w-full px-3 md:px-4 py-2.5 md:py-3 bg-cream rounded-xl border border-gold/10 focus:outline-none focus:ring-2 focus:ring-burgundy/20 resize-none text-sm md:text-base"
      />
    </div>
  );
}

function AdminToggle({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center justify-between px-3 md:px-4 py-2 rounded-xl border transition-all gap-2 ${
        active ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-cream border-gold/10 text-stone/40'
      }`}
    >
      <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest">{label}</span>
      {active ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
    </button>
  );
}
