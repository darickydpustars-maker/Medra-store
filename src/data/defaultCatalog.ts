import { HeroConfig, Product } from '../types';

export const DEFAULT_HERO: HeroConfig = {
  image: '/src/assets/images/hero_medra_editorial_1795688996341.jpg',
  eyebrow: 'Autumn — Winter Atelier',
  headline: 'Sculpted Quietude in Silk & Cashmere',
  subheadline:
    'Architectural tailoring and luminous natural textiles crafted in small batches for enduring wardrobe permanence.',
  ctaLabel: 'Explore Collection',
};

export const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 'medra-01',
    name: 'Lumina Bias-Cut Silk Dress',
    price: 890,
    category: 'Dresses',
    description:
      'Cut on the true bias from 30-momme mulberry charmeuse in warm champagne ivory. Features a softly draped cowl neckline and fluid ankle-grazing hem.',
    sizes: ['S', 'M', 'L'],
    image: '/src/assets/images/product_silk_slip_dress_1795688996655.jpg',
    createdAt: 1700000001000,
  },
  {
    id: 'medra-02',
    name: 'Vespera Double-Faced Cashmere Trench',
    price: 1650,
    category: 'Outerwear',
    description:
      'Hand-finished double-faced Mongolian cashmere and virgin wool blend in warm sand. Designed with generous notched lapels, horn buttons, and a tonal tie belt.',
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/src/assets/images/product_cashmere_trench_1795688996950.jpg',
    createdAt: 1700000002000,
  },
  {
    id: 'medra-03',
    name: 'Soraia Pleated-Cuff Organza Blouse',
    price: 540,
    category: 'Tops',
    description:
      'Sheer-matte Italian silk organza with a high mock collar, asymmetric bodice drape, and crisp knife-pleated cuffs for architectural movement.',
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/src/assets/images/product_linen_blouse_1795688996732.jpg',
    createdAt: 1700000003000,
  },
  {
    id: 'medra-04',
    name: 'Palazzo Box-Calf Top-Handle Bag',
    price: 1280,
    category: 'Accessories',
    description:
      'Structured architectural handbag crafted from full-grain espresso calfskin leather with suede lining and a custom brushed champagne-gold turnlock.',
    sizes: ['M'],
    image: '/src/assets/images/product_sculpted_tote_1795688997694.jpg',
    createdAt: 1700000004000,
  },
  {
    id: 'medra-05',
    name: 'Nocturne Micro-Pleated Gown',
    price: 1420,
    category: 'Dresses',
    description:
      'Floor-sweeping sleeveless evening silhouette engineered with sunray micro-pleats in deep obsidian crepe, cinched subtly at the waist with a satin band.',
    sizes: ['S', 'M', 'L'],
    image: '/src/assets/images/product_pleated_gown_1795688997708.jpg',
    createdAt: 1700000005000,
  },
  {
    id: 'medra-06',
    name: 'Atrium Belted Ivory Silk Coat',
    price: 1580,
    category: 'Outerwear',
    description:
      'Our signature limestone-gallery campaign coat in heavy woven ivory silk-wool twill, tailored with sharp shoulders and an elongated sash belt.',
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/src/assets/images/hero_medra_editorial_1795688996341.jpg',
    createdAt: 1700000006000,
  },
];
