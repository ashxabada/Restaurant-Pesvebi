export type Language = 'ka' | 'en' | 'ru';

export interface MenuItemData {
  id: number;
  groupName: string;
  groupNameEn: string;
  groupNameRu: string;
  nameKa: string;
  nameEn: string;
  nameRu: string;
  price: number;
  descriptionKa: string;
  descriptionEn: string;
  descriptionRu: string;
  isVegan: boolean;
  isVegetarian: boolean;
  isFasting: boolean;
  isPopular: boolean;
  isActive: boolean;
  allergens: string;
  imageUrl: string;
  displayOrder: number;
}

export interface SiteSettingsData {
  hero_image_url: string;
  restaurant_name_ka: string;
  restaurant_name_en: string;
  restaurant_name_ru: string;
  cta_label_ka: string;
  cta_label_en: string;
  cta_label_ru: string;
  about_text_ka: string;
  about_text_en: string;
  about_text_ru: string;
  instagram_url: string;
  facebook_url: string;
  google_maps_url: string;
  phone_number: string;
  seo_title: string;
  seo_description: string;
  seo_keywords: string;
  reel_1_url?: string;
  reel_2_url?: string;
  [key: string]: any;
}

export interface OrderItem {
  id: number;
  name: string;
  quantity: number;
  category: string;
}
