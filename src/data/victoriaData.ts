export interface Product {
  name: string;
  description: string;
  category: string;
  price: number;
}

export const CONFIG = {
  whatsapp: '923000000000',
  phone: '+92 300 0000000',
  email: 'support@victoriascent.example',
  address: 'Victoria Scent Store, Lahore, Pakistan',
  social: {
    facebook: '#',
    instagram: '#',
    tiktok: '#',
    twitter: '#',
    linkedin: '#',
  },
};

export const PRODUCTS: Product[] = [
  { name: 'Victoria Oud Royale', description: 'A rich oud with amber warmth and refined woods.', category: 'Oud', price: 3499 },
  { name: 'Midnight Noir', description: 'Dark woods, musk and a smooth evening finish.', category: 'Classic', price: 3299 },
  { name: 'Royal Amber', description: 'Warm amber, soft vanilla and elegant spice.', category: 'Winter', price: 2999 },
  { name: 'Velvet Oud', description: 'Velvety oud layered with creamy musk.', category: 'Oud', price: 3199 },
  { name: 'Golden Elixir', description: 'A polished golden blend of amber and citrus.', category: 'Rare', price: 3399 },
  { name: 'Imperial Musk', description: 'Clean musk with a subtle woody trail.', category: 'Classic', price: 2899 },
  { name: 'Black Signature', description: 'Bold leather, woods and modern musk.', category: 'Men', price: 3099 },
  { name: 'Rose Noir', description: 'Dark rose balanced with warm amber.', category: 'Women', price: 2999 },
  { name: 'Arabian Crown', description: 'Spiced woods with a luxurious oriental character.', category: 'Oud', price: 3599 },
  { name: 'Citrus Veil', description: 'Bright citrus opening with a clean dry-down.', category: 'Citrus', price: 2499 },
  { name: 'Ocean Gold', description: 'Fresh aquatic notes with a warm golden base.', category: 'Summer', price: 2699 },
  { name: 'Vanilla Smoke', description: 'Creamy vanilla wrapped in soft smoky woods.', category: 'Winter', price: 2799 },
  { name: 'Saffron Silk', description: 'Saffron, amber and smooth woods.', category: 'Rare', price: 3199 },
  { name: 'White Musk', description: 'Soft clean musk for everyday wear.', category: 'Classic', price: 2299 },
  { name: 'Fruity Bloom', description: 'Juicy fruit notes with a floral heart.', category: 'Women', price: 2399 },
  { name: 'Green Oud', description: 'Fresh greens meeting deep oud.', category: 'Oud', price: 2999 },
  { name: 'Cedar Code', description: 'Dry cedar, musk and understated spice.', category: 'Men', price: 2599 },
  { name: 'Amber Rose', description: 'Warm rose and amber with a polished finish.', category: 'Women', price: 2699 },
  { name: 'Mint Leather', description: 'Cool mint lifted over refined leather.', category: 'Men', price: 2799 },
  { name: 'Lemon Woods', description: 'Crisp lemon and elegant woods.', category: 'Citrus', price: 2399 },
  { name: 'Musk Rain', description: 'Fresh musk with a soft clean trail.', category: 'Summer', price: 2499 },
  { name: 'Daily Fresh', description: 'An easy everyday fragrance with fresh citrus.', category: 'Summer', price: 1899 },
  { name: 'Classic Bloom', description: 'Gentle florals with a creamy base.', category: 'Women', price: 1999 },
  { name: 'Urban Musk', description: 'Clean musk for work and casual wear.', category: 'Men', price: 2099 },
  { name: 'Warm Spice', description: 'Soft spice and woods for cooler evenings.', category: 'Winter', price: 2199 },
  { name: 'Cedar Mist', description: 'Light cedar with airy freshness.', category: 'Classic', price: 1999 },
  { name: 'Sweet Amber', description: 'Comforting amber and vanilla.', category: 'Women', price: 2199 },
  { name: 'Fresh Oud', description: 'A lighter oud profile for daily use.', category: 'Oud', price: 2299 },
  { name: 'Citrus Mint', description: 'Refreshing mint and sparkling citrus.', category: 'Citrus', price: 2099 },
  { name: 'Soft Vanilla', description: 'Smooth vanilla with subtle musk.', category: 'Women', price: 1999 },
];

// Full 12-card (4 full rows of 3) grids matching the Gallery ALL card layout
// so Hot Products -> Best Selling, Best Selling -> Regular Collection, and Regular Collection -> Fragrance Worlds are completely filled.
export const HOT_PRODUCTS: Product[] = PRODUCTS.slice(0, 12);
export const BEST_SELLING: Product[] = PRODUCTS.slice(12, 24);
export const REGULAR_COLLECTION: Product[] = [
  ...PRODUCTS.slice(24, 30),
  ...PRODUCTS.slice(3, 9),
];

export const GALLERY_ALL: Product[] = [
  ...PRODUCTS,
  ...PRODUCTS.slice(3, 15),
];

export const GALLERY_CATEGORIES = [
  'ALL',
  'SUMMER',
  'WINTER',
  'CLASSIC',
  'RARE',
  'OUD',
  'CITRUS',
  'VANILLA',
  'WOMEN',
  'MEN',
  'COLOGNE',
  'TESTERS',
  'WAX',
  'OIL',
];

export const BUNDLES: { id: string; title: string; names: string[] }[] = [
  { id: 'b1', title: 'Oud Bundle', names: ['Victoria Oud Royale', 'Velvet Oud', 'Green Oud'] },
  { id: 'b2', title: 'Creed Bundle', names: ['Imperial Creed', 'Royal Creed', 'Noir Creed'] },
  { id: 'b3', title: 'Fruity Bundle', names: ['Fruity Bloom', 'Berry Mist', 'Sweet Bloom'] },
  { id: 'b4', title: 'Citrus Mint Bundle', names: ['Citrus Mint', 'Lemon Woods', 'Mint Leather'] },
  { id: 'b5', title: 'Wax Bundle', names: ['Royal Wax', 'Amber Wax', 'Oud Wax'] },
];

export function formatMoney(n: number): string {
  return 'PKR ' + n.toLocaleString();
}
