export interface LanguageText {
  hi: string;
  en: string;
}
export interface Category {
  id: bigint;
  icon: string;
  name: LanguageText;
}
export interface Product {
  id: bigint;
  categoryId: bigint;
  name: LanguageText;
  description: LanguageText;
  imageUrl: string;
  price: bigint;
}

export const CATEGORIES: Category[] = [
  { id: 1n, icon: "🥦", name: { hi: "किराना", en: "Groceries" } },
  { id: 2n, icon: "👗", name: { hi: "कपड़े", en: "Clothing" } },
  { id: 3n, icon: "🏠", name: { hi: "घरेलू सामान", en: "Household" } },
  { id: 4n, icon: "📱", name: { hi: "इलेक्ट्रॉनिक्स", en: "Electronics" } },
];

export const PRODUCTS: Product[] = [
  {
    id: 1n,
    categoryId: 1n,
    name: { hi: "टमाटर", en: "Tomatoes" },
    description: { hi: "ताजे लाल टमाटर 1 किलो", en: "Fresh red tomatoes 1 kg" },
    imageUrl: "/assets/generated/tomatoes.dim_400x400.jpg",
    price: 40n,
  },
  {
    id: 2n,
    categoryId: 1n,
    name: { hi: "आलू", en: "Potatoes" },
    description: { hi: "देसी आलू 1 किलो", en: "Desi potatoes 1 kg" },
    imageUrl: "/assets/generated/vegetables-fresh.dim_400x400.jpg",
    price: 30n,
  },
  {
    id: 3n,
    categoryId: 1n,
    name: { hi: "प्याज़", en: "Onions" },
    description: { hi: "प्याज़ 1 किलो", en: "Onions 1 kg" },
    imageUrl: "/assets/generated/vegetables-fresh.dim_400x400.jpg",
    price: 35n,
  },
  {
    id: 4n,
    categoryId: 1n,
    name: { hi: "गोभी", en: "Cauliflower" },
    description: { hi: "ताज़ी गोभी", en: "Fresh cauliflower" },
    imageUrl: "/assets/generated/cauliflower-cabbage.dim_400x400.jpg",
    price: 50n,
  },
  {
    id: 5n,
    categoryId: 1n,
    name: { hi: "बैंगन", en: "Beetroot" },
    description: { hi: "ताज़ा चुकंदर 500g", en: "Fresh beetroot 500g" },
    imageUrl: "/assets/generated/vegetables-fresh.dim_400x400.jpg",
    price: 30n,
  },
  {
    id: 6n,
    categoryId: 1n,
    name: { hi: "खीरा", en: "Cucumber" },
    description: { hi: "ताज़ा खीरा", en: "Fresh cucumber" },
    imageUrl: "/assets/generated/vegetables-fresh.dim_400x400.jpg",
    price: 25n,
  },
  {
    id: 7n,
    categoryId: 1n,
    name: { hi: "केले", en: "Bananas" },
    description: { hi: "पके केले 1 दर्जन", en: "Ripe bananas 1 dozen" },
    imageUrl: "/assets/generated/bananas.dim_400x400.jpg",
    price: 60n,
  },
  {
    id: 8n,
    categoryId: 1n,
    name: { hi: "फल टोकरी", en: "Assorted Fruits" },
    description: { hi: "मिश्रित ताजे फल", en: "Mixed fresh fruits" },
    imageUrl: "/assets/generated/fruits-assorted.dim_400x400.jpg",
    price: 150n,
  },
  {
    id: 9n,
    categoryId: 1n,
    name: { hi: "पपीता", en: "Papaya" },
    description: { hi: "मीठा पपीता", en: "Sweet papaya" },
    imageUrl: "/assets/generated/fruits-assorted.dim_400x400.jpg",
    price: 80n,
  },
  {
    id: 10n,
    categoryId: 1n,
    name: { hi: "सेब", en: "Apples" },
    description: { hi: "ताजे सेब 1 किलो", en: "Fresh apples 1 kg" },
    imageUrl: "/assets/generated/fruits-assorted.dim_400x400.jpg",
    price: 120n,
  },
  {
    id: 11n,
    categoryId: 1n,
    name: { hi: "बासमती चावल", en: "Basmati Rice" },
    description: {
      hi: "प्रीमियम बासमती चावल 5 किलो",
      en: "Premium basmati rice 5 kg",
    },
    imageUrl: "/assets/generated/rice-basmati.dim_400x400.jpg",
    price: 350n,
  },
  {
    id: 12n,
    categoryId: 2n,
    name: { hi: "साड़ी", en: "Saree" },
    description: { hi: "सुंदर सिल्क साड़ी", en: "Beautiful silk saree" },
    imageUrl: "/assets/generated/womens-saree.dim_400x400.jpg",
    price: 1200n,
  },
  {
    id: 13n,
    categoryId: 2n,
    name: { hi: "लहंगा", en: "Lehenga" },
    description: { hi: "डिज़ाइनर लहंगा", en: "Designer lehenga" },
    imageUrl: "/assets/generated/womens-lehenga.dim_400x400.jpg",
    price: 2500n,
  },
  {
    id: 14n,
    categoryId: 2n,
    name: { hi: "सलवार कमीज़", en: "Salwar Kameez" },
    description: { hi: "कॉटन सलवार कमीज़", en: "Cotton salwar kameez" },
    imageUrl: "/assets/generated/salwar-kameez.dim_400x400.jpg",
    price: 800n,
  },
  {
    id: 15n,
    categoryId: 2n,
    name: { hi: "कुर्ती", en: "Kurti" },
    description: { hi: "प्रिंटेड कुर्ती", en: "Printed kurti" },
    imageUrl: "/assets/generated/womens-kurti.dim_400x400.jpg",
    price: 500n,
  },
  {
    id: 16n,
    categoryId: 2n,
    name: { hi: "शर्ट", en: "Shirt" },
    description: { hi: "फॉर्मल शर्ट", en: "Formal shirt" },
    imageUrl: "/assets/generated/mens-shirt.dim_400x400.jpg",
    price: 700n,
  },
  {
    id: 17n,
    categoryId: 2n,
    name: { hi: "जींस", en: "Jeans" },
    description: { hi: "डेनिम जींस", en: "Denim jeans" },
    imageUrl: "/assets/generated/mens-jeans.dim_400x400.jpg",
    price: 900n,
  },
  {
    id: 18n,
    categoryId: 3n,
    name: { hi: "प्रेशर कुकर", en: "Pressure Cooker" },
    description: { hi: "5 लीटर प्रेशर कुकर", en: "5 litre pressure cooker" },
    imageUrl: "/assets/generated/pressure-cooker.dim_400x400.jpg",
    price: 1200n,
  },
  {
    id: 19n,
    categoryId: 3n,
    name: { hi: "सीलिंग फैन", en: "Ceiling Fan" },
    description: { hi: "एनर्जी सेवर सीलिंग फैन", en: "Energy saver ceiling fan" },
    imageUrl: "/assets/generated/ceiling-fan.dim_400x400.jpg",
    price: 2500n,
  },
  {
    id: 20n,
    categoryId: 3n,
    name: { hi: "अलमारी", en: "Almirah" },
    description: { hi: "स्टील अलमारी", en: "Steel almirah" },
    imageUrl: "/assets/generated/steel-almirah.dim_400x400.jpg",
    price: 8000n,
  },
  {
    id: 21n,
    categoryId: 4n,
    name: { hi: "iPhone 15", en: "iPhone 15" },
    description: { hi: "एप्पल iPhone 15 128GB", en: "Apple iPhone 15 128GB" },
    imageUrl: "/assets/generated/iphone15.dim_400x400.jpg",
    price: 75000n,
  },
  {
    id: 22n,
    categoryId: 4n,
    name: { hi: "Samsung Smart TV", en: "Samsung Smart TV" },
    description: {
      hi: "43 इंच Samsung Smart TV",
      en: "43 inch Samsung Smart TV",
    },
    imageUrl: "/assets/generated/samsung-tv.dim_400x400.jpg",
    price: 35000n,
  },
  {
    id: 23n,
    categoryId: 4n,
    name: { hi: "iPad", en: "iPad" },
    description: { hi: "Apple iPad 10th Gen", en: "Apple iPad 10th Gen" },
    imageUrl: "/assets/generated/ipad.dim_400x400.jpg",
    price: 45000n,
  },
  {
    id: 24n,
    categoryId: 4n,
    name: { hi: "HP लैपटॉप", en: "HP Laptop" },
    description: { hi: "HP लैपटॉप Core i5", en: "HP Laptop Core i5" },
    imageUrl: "/assets/generated/hp-laptop.dim_400x400.jpg",
    price: 55000n,
  },
  {
    id: 25n,
    categoryId: 4n,
    name: { hi: "एंड्रॉइड टैबलेट", en: "Android Tablet" },
    description: { hi: "10 इंच एंड्रॉइड टैबलेट", en: "10 inch Android tablet" },
    imageUrl: "/assets/generated/android-tablet.dim_400x400.jpg",
    price: 15000n,
  },
  {
    id: 26n,
    categoryId: 4n,
    name: { hi: "ईयरबड्स", en: "Earbuds" },
    description: { hi: "वायरलेस ईयरबड्स", en: "Wireless earbuds" },
    imageUrl: "/assets/generated/earbuds.dim_400x400.jpg",
    price: 2000n,
  },
  {
    id: 27n,
    categoryId: 4n,
    name: { hi: "स्मार्टवॉच", en: "Smartwatch" },
    description: { hi: "फिटनेस स्मार्टवॉच", en: "Fitness smartwatch" },
    imageUrl: "/assets/generated/smartwatch.dim_400x400.jpg",
    price: 5000n,
  },
];

export function getProductsByCategory(categoryId: bigint): Product[] {
  return PRODUCTS.filter((p) => p.categoryId === categoryId);
}

export function getProductById(id: bigint): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase();
  return PRODUCTS.filter(
    (p) =>
      p.name.hi.toLowerCase().includes(q) ||
      p.name.en.toLowerCase().includes(q) ||
      p.description.hi.toLowerCase().includes(q) ||
      p.description.en.toLowerCase().includes(q),
  );
}
