import { db } from "./db";
import { menuItems, siteSettings } from "@shared/schema";
import { sql } from "drizzle-orm";

export async function seedDatabase() {
  const existingItems = await db.select().from(menuItems);
  if (existingItems.length > 0) {
    console.log("Database already seeded, skipping...");
    return;
  }

  console.log("Seeding database...");

  const defaultSettings = [
    ['hero_image_url', 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1920'],
    ['restaurant_name_ka', 'ფესვები'],
    ['restaurant_name_en', 'Pesvebi'],
    ['restaurant_name_ru', 'Песвеби'],
    ['cta_label_ka', 'მენიუ'],
    ['cta_label_en', 'Menu'],
    ['cta_label_ru', 'Меню'],
    ['about_text_ka', 'ჩვენი რესტორანი მდებარეობს ბორჯომის შუაგულში. ჩვენ ვთავაზობთ ავთენტურ ქართულ სამზარეულოს, დამზადებულს ტრადიციული რეცეპტებით და ადგილობრივი ინგრედიენტებით.'],
    ['about_text_en', 'Our restaurant is located in the heart of Borjomi. We offer authentic Georgian cuisine, prepared with traditional recipes and locally sourced ingredients.'],
    ['about_text_ru', 'Наш ресторан расположен в самом сердце Боржоми. Мы предлагаем аутентичную грузинскую кухню, приготовленную по традиционным рецептам из местных ингредиентов.'],
    ['instagram_url', 'https://instagram.com'],
    ['facebook_url', 'https://facebook.com'],
    ['google_maps_url', 'https://maps.google.com'],
    ['phone_number', '+995 555 000 000'],
    ['seo_title', 'Pesvebi Restaurant - Borjomi'],
    ['seo_description', 'Authentic Georgian cuisine in Borjomi'],
    ['seo_keywords', 'georgian food, borjomi, restaurant, khinkali, khachapuri'],
    ['reel_1_url', ''],
    ['reel_2_url', ''],
    ['reels_subtitle_ka', 'გაიცანით ჩვენი ხელობა'],
    ['reels_subtitle_en', 'Experience our craft'],
    ['reels_subtitle_ru', 'Откройте наше мастерство'],
  ];

  for (const [key, value] of defaultSettings) {
    await db.insert(siteSettings).values({ key, value }).onConflictDoUpdate({
      target: siteSettings.key,
      set: { value },
    });
  }

  const menuData = [
    { groupName: 'სალათები', groupNameEn: 'Salads', groupNameRu: 'Салаты', nameKa: 'კიტრი-პომიდორი ქართულად', nameEn: 'Georgian Salad with Walnut', nameRu: 'Грузинский Салат с Орехами', price: 15, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: false, isVegetarian: true, isFasting: false, isPopular: false, isActive: true, allergens: '["Nuts"]', imageUrl: '', displayOrder: 0 },
    { groupName: 'სალათები', groupNameEn: 'Salads', groupNameRu: 'Салаты', nameKa: 'კიტრი-პომიდვრის სალათი', nameEn: 'Tomato-Cucumber Salad', nameRu: 'Салат из Огурцов и Помидоров', price: 12, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: true, isVegetarian: true, isFasting: false, isPopular: false, isActive: true, allergens: '[]', imageUrl: '', displayOrder: 1 },
    { groupName: 'სალათები', groupNameEn: 'Salads', groupNameRu: 'Салаты', nameKa: 'მწვანე სალათი', nameEn: 'Greek Salad', nameRu: 'Зелённый Салат', price: 10, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: false, isVegetarian: true, isFasting: false, isPopular: false, isActive: true, allergens: '["Dairy"]', imageUrl: '', displayOrder: 2 },
    { groupName: 'სალათები', groupNameEn: 'Salads', groupNameRu: 'Салаты', nameKa: 'სალათი "ცეზარი"', nameEn: 'Salad "Caesar"', nameRu: 'Салат "Цезарь"', price: 18, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: false, isVegetarian: false, isFasting: false, isPopular: false, isActive: true, allergens: '["Gluten", "Dairy", "Eggs", "Fish"]', imageUrl: '', displayOrder: 3 },
    { groupName: 'სალათები', groupNameEn: 'Salads', groupNameRu: 'Салаты', nameKa: 'საფირმო სალათი "ფესვები"', nameEn: 'Salad "Pesvebi"', nameRu: 'Салат "Песвеби"', price: 20, descriptionKa: 'ახლადშემწვარი ხორცი სალათის ფოთოლში, მოთუშული ბოსტნეული, ლიმნით, ბროწეულით და თხელი პურით', descriptionEn: 'Just fried fresh meat for choice, stewed vegetables with lemon, pomegranate & griddle-bread', descriptionRu: 'Свежее жареное мясо с тушёными овощами, лимоном, гранатом и лепёшкой', isVegan: false, isVegetarian: false, isFasting: false, isPopular: true, isActive: true, allergens: '["Gluten", "Nuts"]', imageUrl: '', displayOrder: 4 },
    { groupName: 'ცივი აპეტაიზერი', groupNameEn: 'Cold Appetizers', groupNameRu: 'Холодные Закуски', nameKa: 'მწვანილის დაფა', nameEn: 'Plate of Fresh Herbs', nameRu: 'Ассорти из Зелени', price: 10, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: true, isVegetarian: true, isFasting: false, isPopular: false, isActive: true, allergens: '[]', imageUrl: '', displayOrder: 5 },
    { groupName: 'ცივი აპეტაიზერი', groupNameEn: 'Cold Appetizers', groupNameRu: 'Холодные Закуски', nameKa: 'მჟავის დაფა', nameEn: 'Plate of Marinade Vegetables', nameRu: 'Овощной Маринад', price: 12, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: true, isVegetarian: true, isFasting: false, isPopular: false, isActive: true, allergens: '[]', imageUrl: '', displayOrder: 6 },
    { groupName: 'ცივი აპეტაიზერი', groupNameEn: 'Cold Appetizers', groupNameRu: 'Холодные Закуски', nameKa: 'ბადრიჯანი ნიგვზით', nameEn: 'Eggplant with Walnuts', nameRu: 'Баклажаны с Орехами', price: 10, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: true, isVegetarian: true, isFasting: false, isPopular: true, isActive: true, allergens: '["Nuts"]', imageUrl: '', displayOrder: 7 },
    { groupName: 'ცივი აპეტაიზერი', groupNameEn: 'Cold Appetizers', groupNameRu: 'Холодные Закуски', nameKa: 'ქართული ყველის დაფა', nameEn: 'Plate of Georgian Cheese', nameRu: 'Ассорти Грузинского Сыра', price: 25, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: false, isVegetarian: true, isFasting: false, isPopular: false, isActive: true, allergens: '["Dairy"]', imageUrl: '', displayOrder: 8 },
    { groupName: 'ცომეული', groupNameEn: 'Baked Goods', groupNameRu: 'Выпечка', nameKa: 'ხაჭაპური იმერული', nameEn: 'Khachapuri Imeruli', nameRu: 'Хачапури Имеретинский', price: 14, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: false, isVegetarian: true, isFasting: false, isPopular: true, isActive: true, allergens: '["Gluten", "Dairy"]', imageUrl: '', displayOrder: 9 },
    { groupName: 'ცომეული', groupNameEn: 'Baked Goods', groupNameRu: 'Выпечка', nameKa: 'ხაჭაპური მეგრული', nameEn: 'Khachapuri "Megruli"', nameRu: 'Хачапури Мегрелский', price: 23, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: false, isVegetarian: true, isFasting: false, isPopular: true, isActive: true, allergens: '["Gluten", "Dairy"]', imageUrl: '', displayOrder: 10 },
    { groupName: 'ცომეული', groupNameEn: 'Baked Goods', groupNameRu: 'Выпечка', nameKa: 'ხაჭაპური აჭარული', nameEn: 'Khachapuri "Acharuli"', nameRu: 'Хачапури Аджарский', price: 18, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: false, isVegetarian: true, isFasting: false, isPopular: true, isActive: true, allergens: '["Gluten", "Dairy", "Eggs"]', imageUrl: '', displayOrder: 11 },
    { groupName: 'ცომეული', groupNameEn: 'Baked Goods', groupNameRu: 'Выпечка', nameKa: 'ლობიანი', nameEn: 'Lobiani (Bean Pie)', nameRu: 'Лобиани', price: 13, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: true, isVegetarian: true, isFasting: false, isPopular: false, isActive: true, allergens: '["Gluten"]', imageUrl: '', displayOrder: 12 },
    { groupName: 'ცომეული', groupNameEn: 'Baked Goods', groupNameRu: 'Выпечка', nameKa: 'მჭადი', nameEn: 'Corn Bread', nameRu: 'Кукурузный Хлеб', price: 2, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: true, isVegetarian: true, isFasting: false, isPopular: false, isActive: true, allergens: '["Gluten"]', imageUrl: '', displayOrder: 13 },
    { groupName: 'ცომეული', groupNameEn: 'Baked Goods', groupNameRu: 'Выпечка', nameKa: 'ელარჯი', nameEn: 'Elarji', nameRu: 'Эларджи', price: 20, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: false, isVegetarian: true, isFasting: false, isPopular: false, isActive: true, allergens: '["Dairy"]', imageUrl: '', displayOrder: 14 },
    { groupName: 'წვნიანები', groupNameEn: 'Soups', groupNameRu: 'Супы', nameKa: 'თათარიახნი', nameEn: 'Beef Broth with Garlic', nameRu: 'Говяжий Булён с Чесноком', price: 13, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: false, isVegetarian: false, isFasting: false, isPopular: false, isActive: true, allergens: '[]', imageUrl: '', displayOrder: 15 },
    { groupName: 'წვნიანები', groupNameEn: 'Soups', groupNameRu: 'Супы', nameKa: 'ხარჩო', nameEn: 'Kharcho Soup', nameRu: 'Суп Харчо', price: 15, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: false, isVegetarian: false, isFasting: false, isPopular: true, isActive: true, allergens: '["Nuts"]', imageUrl: '', displayOrder: 16 },
    { groupName: 'წვნიანები', groupNameEn: 'Soups', groupNameRu: 'Супы', nameKa: 'ჩიხირთმა', nameEn: 'Chikhirtma', nameRu: 'Чихиртма', price: 13, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: false, isVegetarian: false, isFasting: false, isPopular: false, isActive: true, allergens: '["Eggs"]', imageUrl: '', displayOrder: 17 },
    { groupName: 'მთავარი კერძები', groupNameEn: 'Main Dishes', groupNameRu: 'Основные Блюда', nameKa: 'ოჯახური', nameEn: 'Ojakhuri (Family Style Meat & Potatoes)', nameRu: 'Оджахури', price: 25, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: false, isVegetarian: false, isFasting: false, isPopular: true, isActive: true, allergens: '[]', imageUrl: '', displayOrder: 18 },
    { groupName: 'მთავარი კერძები', groupNameEn: 'Main Dishes', groupNameRu: 'Основные Блюда', nameKa: 'შქმერული', nameEn: 'Shkmeruli (Chicken in Garlic Cream)', nameRu: 'Шкмерули', price: 25, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: false, isVegetarian: false, isFasting: false, isPopular: true, isActive: true, allergens: '["Dairy"]', imageUrl: '', displayOrder: 19 },
    { groupName: 'მთავარი კერძები', groupNameEn: 'Main Dishes', groupNameRu: 'Основные Блюда', nameKa: 'ჩაშუშული', nameEn: 'Chashushuli (Beef Stew)', nameRu: 'Чашушули', price: 20, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: false, isVegetarian: false, isFasting: false, isPopular: false, isActive: true, allergens: '[]', imageUrl: '', displayOrder: 20 },
    { groupName: 'მთავარი კერძები', groupNameEn: 'Main Dishes', groupNameRu: 'Основные Блюда', nameKa: 'ქაბაბი', nameEn: 'Kababi', nameRu: 'Кебаб', price: 18, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: false, isVegetarian: false, isFasting: false, isPopular: false, isActive: true, allergens: '[]', imageUrl: '', displayOrder: 21 },
    { groupName: 'მწვადეული', groupNameEn: 'Grilled Meats', groupNameRu: 'Шашлыки', nameKa: 'ხბოს მწვადი', nameEn: 'Veal Kebab', nameRu: 'Шашлык из Телятины', price: 30, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: false, isVegetarian: false, isFasting: false, isPopular: true, isActive: true, allergens: '[]', imageUrl: '', displayOrder: 22 },
    { groupName: 'მწვადეული', groupNameEn: 'Grilled Meats', groupNameRu: 'Шашлыки', nameKa: 'ქათმის მწვადი', nameEn: 'Chicken Kebab', nameRu: 'Шашлык из Курицы', price: 18, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: false, isVegetarian: false, isFasting: false, isPopular: false, isActive: true, allergens: '[]', imageUrl: '', displayOrder: 23 },
    { groupName: 'მწვადეული', groupNameEn: 'Grilled Meats', groupNameRu: 'Шашлыки', nameKa: 'ღორის მწვადი', nameEn: 'Pork Kebab', nameRu: 'Шашлык из Свинины', price: 22, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: false, isVegetarian: false, isFasting: false, isPopular: false, isActive: true, allergens: '[]', imageUrl: '', displayOrder: 24 },
    { groupName: 'გარნირები', groupNameEn: 'Side Dishes', groupNameRu: 'Гарниры', nameKa: 'შემწვარი კარტოფილი', nameEn: 'Fried Potatoes', nameRu: 'Жареный Картофель', price: 8, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: true, isVegetarian: true, isFasting: true, isPopular: false, isActive: true, allergens: '[]', imageUrl: '', displayOrder: 25 },
    { groupName: 'გარნირები', groupNameEn: 'Side Dishes', groupNameRu: 'Гарниры', nameKa: 'ბრინჯი', nameEn: 'Rice', nameRu: 'Рис', price: 6, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: true, isVegetarian: true, isFasting: true, isPopular: false, isActive: true, allergens: '[]', imageUrl: '', displayOrder: 26 },
    { groupName: 'სოუსები', groupNameEn: 'Sauces', groupNameRu: 'Соусы', nameKa: 'ტყემალი', nameEn: 'Tkemali (Plum Sauce)', nameRu: 'Ткемали', price: 3, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: true, isVegetarian: true, isFasting: true, isPopular: false, isActive: true, allergens: '[]', imageUrl: '', displayOrder: 27 },
    { groupName: 'სოუსები', groupNameEn: 'Sauces', groupNameRu: 'Соусы', nameKa: 'აჯიკა', nameEn: 'Adjika (Hot Pepper Sauce)', nameRu: 'Аджика', price: 3, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: true, isVegetarian: true, isFasting: true, isPopular: false, isActive: true, allergens: '[]', imageUrl: '', displayOrder: 28 },
    { groupName: 'სოუსები', groupNameEn: 'Sauces', groupNameRu: 'Соусы', nameKa: 'საცებელი', nameEn: 'Satsebeli (Tomato Sauce)', nameRu: 'Сацебели', price: 3, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: true, isVegetarian: true, isFasting: true, isPopular: false, isActive: true, allergens: '[]', imageUrl: '', displayOrder: 29 },
    { groupName: 'დესერტი', groupNameEn: 'Desserts', groupNameRu: 'Десерты', nameKa: 'ჩურჩხელა', nameEn: 'Churchkhela', nameRu: 'Чурчхела', price: 5, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: false, isVegetarian: true, isFasting: false, isPopular: true, isActive: true, allergens: '["Nuts"]', imageUrl: '', displayOrder: 30 },
    { groupName: 'დესერტი', groupNameEn: 'Desserts', groupNameRu: 'Десерты', nameKa: 'პელამუში', nameEn: 'Pelamushi (Grape Pudding)', nameRu: 'Пеламуши', price: 5, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: true, isVegetarian: true, isFasting: false, isPopular: false, isActive: true, allergens: '[]', imageUrl: '', displayOrder: 31 },
    { groupName: 'გამაგრილებელი სასმელები', groupNameEn: 'Cold Drinks', groupNameRu: 'Прохладительные Напитки', nameKa: 'ლიმონათი', nameEn: 'Lemonade', nameRu: 'Лимонад', price: 5, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: true, isVegetarian: true, isFasting: true, isPopular: false, isActive: true, allergens: '[]', imageUrl: '', displayOrder: 32 },
    { groupName: 'გამაგრილებელი სასმელები', groupNameEn: 'Cold Drinks', groupNameRu: 'Прохладительные Напитки', nameKa: 'მინერალური წყალი', nameEn: 'Mineral Water', nameRu: 'Минеральная Вода', price: 3, descriptionKa: '', descriptionEn: '', descriptionRu: '', isVegan: true, isVegetarian: true, isFasting: true, isPopular: false, isActive: true, allergens: '[]', imageUrl: '', displayOrder: 33 },
  ];

  for (const item of menuData) {
    await db.insert(menuItems).values(item);
  }

  console.log(`Seeded ${menuData.length} menu items and ${defaultSettings.length} settings`);
}
