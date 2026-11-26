import {
  CatalogBackup,
  GARMENT_SIZES,
  GarmentSize,
  HeroConfig,
  PRODUCT_CATEGORIES,
  Product,
  ProductCategory,
} from '../types';

export const STORAGE_KEYS = {
  PRODUCTS: 'medra_collection_products_v1',
  HERO: 'medra_collection_hero_v1',
  CART: 'medra_collection_cart_v1',
  ADMIN_MODE: 'medra_collection_admin_mode_v1',
} as const;

/**
 * Reads an image file from the user's device using FileReader and gently
 * downscales very large photos via Canvas so Base64 data persists cleanly
 * within browser localStorage limits while preserving editorial clarity.
 */
export function readAndOptimizeImage(
  file: File,
  options: { maxWidth?: number; quality?: number } = {}
): Promise<string> {
  const { maxWidth = 1400, quality = 0.86 } = options;

  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Please select a valid image file (JPG, PNG, or WebP).'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Unable to read the selected image file.'));

    reader.onload = () => {
      const rawDataUrl = reader.result as string;
      const img = new Image();
      img.onerror = () => resolve(rawDataUrl);
      img.onload = () => {
        if (img.width <= maxWidth && file.size <= 450 * 1024) {
          resolve(rawDataUrl);
          return;
        }

        const scale = Math.min(1, maxWidth / img.width);
        const targetWidth = Math.round(img.width * scale);
        const targetHeight = Math.round(img.height * scale);

        const canvas = document.createElement('canvas');
        canvas.width = targetWidth;
        canvas.height = targetHeight;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(rawDataUrl);
          return;
        }

        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
        const mimeType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        const optimized = canvas.toDataURL(mimeType, quality);
        resolve(optimized.length < rawDataUrl.length ? optimized : rawDataUrl);
      };
      img.src = rawDataUrl;
    };

    reader.readAsDataURL(file);
  });
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function exportCatalogJson(hero: HeroConfig, products: Product[]): void {
  const payload: CatalogBackup = {
    brand: 'Medra Collection',
    version: 1,
    exportedAt: new Date().toISOString(),
    hero,
    products,
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  const dateStamp = new Date().toISOString().slice(0, 10);
  anchor.href = url;
  anchor.download = `medra-collection-catalog-${dateStamp}.json`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function parseCatalogBackup(rawText: string): {
  hero?: HeroConfig;
  products: Product[];
} {
  const parsed = JSON.parse(rawText) as Partial<CatalogBackup>;

  if (!parsed || !Array.isArray(parsed.products)) {
    throw new Error('Invalid catalog file: missing "products" array.');
  }

  const validCategories = new Set<string>(PRODUCT_CATEGORIES);
  const validSizes = new Set<string>(GARMENT_SIZES);

  const sanitizedProducts: Product[] = parsed.products.map((item, idx) => {
    if (!item || typeof item.name !== 'string' || typeof item.price !== 'number') {
      throw new Error(`Invalid product entry at index ${idx}.`);
    }

    const category: ProductCategory = validCategories.has(String(item.category))
      ? (item.category as ProductCategory)
      : 'Dresses';

    const sizes: GarmentSize[] = Array.isArray(item.sizes)
      ? (item.sizes.filter((s) => validSizes.has(String(s))) as GarmentSize[])
      : ['S', 'M', 'L'];

    return {
      id: typeof item.id === 'string' && item.id ? item.id : `medra-${Date.now()}-${idx}`,
      name: item.name.trim(),
      price: Math.max(0, Number(item.price) || 0),
      category,
      description: typeof item.description === 'string' ? item.description : '',
      sizes: sizes.length > 0 ? sizes : ['M'],
      image: typeof item.image === 'string' ? item.image : '',
      createdAt: typeof item.createdAt === 'number' ? item.createdAt : Date.now(),
    };
  });

  let sanitizedHero: HeroConfig | undefined;
  if (parsed.hero && typeof parsed.hero.image === 'string') {
    sanitizedHero = {
      image: parsed.hero.image,
      eyebrow: parsed.hero.eyebrow || 'Autumn — Winter Atelier',
      headline: parsed.hero.headline || 'Sculpted Quietude in Silk & Cashmere',
      subheadline:
        parsed.hero.subheadline ||
        'Architectural tailoring and luminous natural textiles crafted in small batches.',
      ctaLabel: parsed.hero.ctaLabel || 'Explore Collection',
    };
  }

  return { hero: sanitizedHero, products: sanitizedProducts };
}

export function estimateLocalStorageUsageKB(): number {
  try {
    let bytes = 0;
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('medra_collection_')) {
        const value = localStorage.getItem(key) || '';
        bytes += (key.length + value.length) * 2;
      }
    }
    return Math.round(bytes / 1024);
  } catch {
    return 0;
  }
}
