// Generated product images mapped by product ID
// IMPORTANT: Images are referenced here in frontend only (not in backend)
export const PRODUCT_IMAGES: Record<number, string> = {
  // Groceries - Staples
  1: "/assets/generated/rice-basmati.dim_400x400.jpg", // Rice
  2: "/assets/generated/vegetables-fresh.dim_400x400.jpg", // Wheat Flour
  9: "/assets/generated/rice-basmati.dim_400x400.jpg", // Sugar
  18: "/assets/generated/vegetables-fresh.dim_400x400.jpg", // Cooking Oil

  // Groceries - Vegetables
  19: "/assets/generated/vegetables-fresh.dim_400x400.jpg", // Beetroot
  20: "/assets/generated/vegetables-fresh.dim_400x400.jpg", // Onion
  21: "/assets/generated/tomatoes.dim_400x400.jpg", // Tomato
  22: "/assets/generated/vegetables-fresh.dim_400x400.jpg", // Cucumber
  23: "/assets/generated/vegetables-fresh.dim_400x400.jpg", // Potato
  24: "/assets/generated/cauliflower-cabbage.dim_400x400.jpg", // Cabbage
  25: "/assets/generated/cauliflower-cabbage.dim_400x400.jpg", // Cauliflower

  // Groceries - Fruits
  26: "/assets/generated/fruits-assorted.dim_400x400.jpg", // Papaya
  27: "/assets/generated/bananas.dim_400x400.jpg", // Banana
  28: "/assets/generated/fruits-assorted.dim_400x400.jpg", // Orange
  29: "/assets/generated/fruits-assorted.dim_400x400.jpg", // Apple
  30: "/assets/generated/fruits-assorted.dim_400x400.jpg", // Grapes

  // Clothing - Men's
  31: "/assets/generated/mens-shirt.dim_400x400.jpg", // Men's Formal Shirt
  32: "/assets/generated/mens-shirt.dim_400x400.jpg", // Men's T-Shirt
  3: "/assets/generated/mens-jeans.dim_400x400.jpg", // Men's Jeans
  33: "/assets/generated/mens-jeans.dim_400x400.jpg", // Men's Chino Pants
  34: "/assets/generated/mens-shirt.dim_400x400.jpg", // Men's Polo Shirt
  35: "/assets/generated/mens-jeans.dim_400x400.jpg", // Men's Track Pants

  // Clothing - Women's
  36: "/assets/generated/womens-saree.dim_400x400.jpg", // Women's Saree
  37: "/assets/generated/salwar-kameez.dim_400x400.jpg", // Women's Salwar Kameez
  38: "/assets/generated/womens-lehenga.dim_400x400.jpg", // Women's Lehenga
  4: "/assets/generated/womens-kurti.dim_400x400.jpg", // Women's Kurti
  39: "/assets/generated/womens-kurti.dim_400x400.jpg", // Women's T-Shirt
  40: "/assets/generated/mens-jeans.dim_400x400.jpg", // Women's Jeans

  // Household
  41: "/assets/generated/steel-almirah.dim_400x400.jpg", // Steel Almirah
  42: "/assets/generated/steel-almirah.dim_400x400.jpg", // Dressing Table
  43: "/assets/generated/pressure-cooker.dim_400x400.jpg", // Pressure Cooker
  44: "/assets/generated/ceiling-fan.dim_400x400.jpg", // Ceiling Fan
  5: "/assets/generated/vegetables-fresh.dim_400x400.jpg", // Bed Sheet
  6: "/assets/generated/pressure-cooker.dim_400x400.jpg", // Cookware Set
  45: "/assets/generated/vegetables-fresh.dim_400x400.jpg", // Pillow Set
  46: "/assets/generated/steel-almirah.dim_400x400.jpg", // Curtains
  47: "/assets/generated/vegetables-fresh.dim_400x400.jpg", // Broom & Dustpan
  48: "/assets/generated/vegetables-fresh.dim_400x400.jpg", // Water Bucket

  // Electronics
  49: "/assets/generated/iphone15.dim_400x400.jpg", // iPhone 15
  50: "/assets/generated/samsung-tv.dim_400x400.jpg", // Samsung Smart TV
  51: "/assets/generated/ipad.dim_400x400.jpg", // iPad
  52: "/assets/generated/hp-laptop.dim_400x400.jpg", // HP Laptop
  53: "/assets/generated/android-tablet.dim_400x400.jpg", // Android Tablet
  54: "/assets/generated/earbuds.dim_400x400.jpg", // Wireless Earbuds
  55: "/assets/generated/smartwatch.dim_400x400.jpg", // Smartwatch
  7: "/assets/generated/android-tablet.dim_400x400.jpg", // Smartphone (Android)
  8: "/assets/generated/samsung-tv.dim_400x400.jpg", // LED TV 42 inch
};

export function getProductImage(productId: number | bigint): string {
  const id = typeof productId === "bigint" ? Number(productId) : productId;
  return (
    PRODUCT_IMAGES[id] ?? "/assets/generated/vegetables-fresh.dim_400x400.jpg"
  );
}
