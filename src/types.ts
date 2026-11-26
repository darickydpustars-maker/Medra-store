export type ProductCategory = 'Dresses' | 'Outerwear' | 'Tops' | 'Accessories';

export type GarmentSize = 'S' | 'M' | 'L' | 'XL';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Dresses',
  'Outerwear',
  'Tops',
  'Accessories',
];

export const GARMENT_SIZES: GarmentSize[] = ['S', 'M', 'L', 'XL'];

export interface Product {
  id: string;
  name: string;
  price: number;
  category: ProductCategory;
  description: string;
  sizes: GarmentSize[];
  image: string;
  createdAt: number;
}

export interface HeroConfig {
  image: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  ctaLabel: string;
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  category: ProductCategory;
  size: GarmentSize;
  quantity: number;
}

export interface CatalogBackup {
  brand: 'Medra Collection';
  version: number;
  exportedAt: string;
  hero: HeroConfig;
  products: Product[];
}
