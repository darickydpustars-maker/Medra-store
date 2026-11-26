import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Download,
  ImagePlus,
  Pencil,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  GARMENT_SIZES,
  GarmentSize,
  HeroConfig,
  PRODUCT_CATEGORIES,
  Product,
  ProductCategory,
} from '../types';
import {
  estimateLocalStorageUsageKB,
  exportCatalogJson,
  formatCurrency,
  parseCatalogBackup,
  readAndOptimizeImage,
} from '../utils/imageStorage';
import { SafeImage } from './SafeImage';

export type AdminTab = 'products' | 'hero' | 'backup';

interface AdminDrawerProps {
  isOpen: boolean;
  activeTab: AdminTab;
  onChangeTab: (tab: AdminTab) => void;
  onClose: () => void;
  products: Product[];
  editingProduct: Product | null;
  onClearEditing: () => void;
  onSaveProduct: (product: Product, isNew: boolean) => void;
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  hero: HeroConfig;
  onSaveHero: (hero: HeroConfig) => void;
  onResetHero: () => void;
  onImportCatalog: (payload: { hero?: HeroConfig; products: Product[] }) => void;
  onResetAllDemo: () => void;
}

export function AdminDrawer({
  isOpen,
  activeTab,
  onChangeTab,
  onClose,
  products,
  editingProduct,
  onClearEditing,
  onSaveProduct,
  onEditProduct,
  onDeleteProduct,
  hero,
  onSaveHero,
  onResetHero,
  onImportCatalog,
  onResetAllDemo,
}: AdminDrawerProps) {
  // Product Form State
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Dresses');
  const [description, setDescription] = useState('');
  const [sizes, setSizes] = useState<GarmentSize[]>(['S', 'M', 'L']);
  const [image, setImage] = useState('');
  const [productError, setProductError] = useState<string | null>(null);
  const [productNotice, setProductNotice] = useState<string | null>(null);
  const [isReadingProductImg, setIsReadingProductImg] = useState(false);

  // Hero Form State
  const [heroDraft, setHeroDraft] = useState<HeroConfig>(hero);
  const [heroError, setHeroError] = useState<string | null>(null);
  const [heroNotice, setHeroNotice] = useState<string | null>(null);
  const [isReadingHeroImg, setIsReadingHeroImg] = useState(false);

  // Backup State
  const [backupNotice, setBackupNotice] = useState<string | null>(null);
  const [backupError, setBackupError] = useState<string | null>(null);
  const [confirmResetDemo, setConfirmResetDemo] = useState(false);
  const [storageKB, setStorageKB] = useState(0);

  const productFileInputRef = useRef<HTMLInputElement>(null);
  const heroFileInputRef = useRef<HTMLInputElement>(null);
  const importFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editingProduct) {
      setName(editingProduct.name);
      setPrice(String(editingProduct.price));
      setCategory(editingProduct.category);
      setDescription(editingProduct.description);
      setSizes(editingProduct.sizes.length > 0 ? editingProduct.sizes : ['M']);
      setImage(editingProduct.image);
      setProductError(null);
      setProductNotice(null);
    } else {
      setName('');
      setPrice('');
      setCategory('Dresses');
      setDescription('');
      setSizes(['S', 'M', 'L']);
      setImage('');
    }
  }, [editingProduct]);

  useEffect(() => {
    setHeroDraft(hero);
  }, [hero]);

  useEffect(() => {
    if (isOpen) {
      setStorageKB(estimateLocalStorageUsageKB());
    }
  }, [isOpen, products, hero]);

  if (!isOpen) return null;

  const toggleSize = (size: GarmentSize) => {
    setSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const handleProductImageUpload = async (file: File | undefined) => {
    if (!file) return;
    setProductError(null);
    setIsReadingProductImg(true);
    try {
      const dataUrl = await readAndOptimizeImage(file, {
        maxWidth: 1000,
        quality: 0.85,
      });
      setImage(dataUrl);
    } catch (err) {
      setProductError(err instanceof Error ? err.message : 'Failed to load photo.');
    } finally {
      setIsReadingProductImg(false);
    }
  };

  const handleHeroImageUpload = async (file: File | undefined) => {
    if (!file) return;
    setHeroError(null);
    setIsReadingHeroImg(true);
    try {
      const dataUrl = await readAndOptimizeImage(file, {
        maxWidth: 1600,
        quality: 0.86,
      });
      const updated = { ...heroDraft, image: dataUrl };
      setHeroDraft(updated);
      onSaveHero(updated);
      setHeroNotice('Custom hero banner uploaded and saved.');
      setStorageKB(estimateLocalStorageUsageKB());
    } catch (err) {
      setHeroError(err instanceof Error ? err.message : 'Failed to load hero photo.');
    } finally {
      setIsReadingHeroImg(false);
    }
  };

  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setProductError(null);
    setProductNotice(null);

    const parsedPrice = Number(price);
    if (!name.trim()) {
      setProductError('Please enter a product name.');
      return;
    }
    if (Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      setProductError('Please enter a valid price greater than 0.');
      return;
    }
    if (sizes.length === 0) {
      setProductError('Please select at least one available size.');
      return;
    }
    if (!image) {
      setProductError('Please upload a product photo from your device.');
      return;
    }

    const isNew = !editingProduct;
    const item: Product = {
      id: editingProduct ? editingProduct.id : `medra-${Date.now()}`,
      name: name.trim(),
      price: Math.round(parsedPrice),
      category,
      description: description.trim(),
      sizes,
      image,
      createdAt: editingProduct ? editingProduct.createdAt : Date.now(),
    };

    onSaveProduct(item, isNew);
    setProductNotice(
      isNew ? `"${item.name}" added to collection.` : `"${item.name}" updated.`
    );
    if (isNew) {
      setName('');
      setPrice('');
      setDescription('');
      setSizes(['S', 'M', 'L']);
      setImage('');
    } else {
      onClearEditing();
    }
    setStorageKB(estimateLocalStorageUsageKB());
  };

  const handleHeroTextSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveHero(heroDraft);
    setHeroNotice('Homepage banner settings saved.');
  };

  const handleImportJson = (file: File | undefined) => {
    if (!file) return;
    setBackupError(null);
    setBackupNotice(null);

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const result = parseCatalogBackup(String(reader.result || ''));
        onImportCatalog(result);
        setBackupNotice(
          `Imported ${result.products.length} product${
            result.products.length === 1 ? '' : 's'
          } into Medra Collection.`
        );
        setStorageKB(estimateLocalStorageUsageKB());
      } catch (err) {
        setBackupError(
          err instanceof Error ? err.message : 'Unable to parse catalog JSON file.'
        );
      }
    };
    reader.onerror = () => setBackupError('Failed to read the selected JSON file.');
    reader.readAsText(file);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#141210]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Medra Collection Store Manager"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#FAF9F6] h-full flex flex-col border-l border-[#1A1A1A]/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#1A1A1A]/10 flex items-center justify-between bg-[#F2EFE9]/70">
          <div>
            <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#A6885E]">
              Store Manager
            </p>
            <h2 className="font-editorial text-2xl font-medium text-[#1A1A1A]">
              Catalog &amp; Visual Studio
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Store Manager"
            className="w-9 h-9 flex items-center justify-center text-[#1A1A1A]/70 hover:text-[#1A1A1A] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div
          role="tablist"
          className="px-6 border-b border-[#1A1A1A]/10 flex items-center gap-6 bg-[#FAF9F6]"
        >
          {(
            [
              { id: 'products', label: 'Products' },
              { id: 'hero', label: 'Hero Banner' },
              { id: 'backup', label: 'Export / Import' },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => onChangeTab(tab.id)}
                className={`py-3.5 text-xs font-medium tracking-[0.12em] uppercase border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-[#1A1A1A] text-[#1A1A1A]'
                    : 'border-transparent text-[#1A1A1A]/55 hover:text-[#1A1A1A]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
          {/* TAB 1: PRODUCTS */}
          {activeTab === 'products' && (
            <>
              <form
                onSubmit={handleProductSubmit}
                className="bg-white border border-[#1A1A1A]/12 p-5 sm:p-6 space-y-5"
              >
                <div className="flex items-center justify-between gap-4 border-b border-[#1A1A1A]/10 pb-3">
                  <h3 className="font-editorial text-2xl text-[#1A1A1A]">
                    {editingProduct ? `Edit: ${editingProduct.name}` : 'Add New Garment'}
                  </h3>
                  {editingProduct && (
                    <button
                      type="button"
                      onClick={onClearEditing}
                      className="text-xs font-medium tracking-[0.1em] uppercase text-[#1A1A1A]/60 hover:text-[#1A1A1A] underline underline-offset-4 cursor-pointer"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>

                {/* Photo Upload Dropzone */}
                <div>
                  <label className="block text-xs font-medium tracking-[0.12em] uppercase text-[#1A1A1A]/75 mb-2">
                    Product Photo (Saved Locally)
                  </label>
                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      handleProductImageUpload(e.dataTransfer.files?.[0]);
                    }}
                    className="border border-dashed border-[#1A1A1A]/25 bg-[#FAF9F6] p-4 flex flex-col sm:flex-row items-center gap-4"
                  >
                    <div className="w-24 h-32 bg-[#EAE4D8] shrink-0 overflow-hidden">
                      {image ? (
                        <SafeImage
                          src={image}
                          alt="Product preview"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#1A1A1A]/35">
                          <ImagePlus className="w-6 h-6" strokeWidth={1.5} />
                        </div>
                      )}
                    </div>

                    <div className="flex-1 text-center sm:text-left">
                      <p className="text-sm text-[#1A1A1A] font-medium mb-1">
                        {isReadingProductImg
                          ? 'Processing image...'
                          : 'Upload from device or drag and drop'}
                      </p>
                      <p className="text-xs text-[#1A1A1A]/55 mb-3">
                        JPG, PNG, or WebP. Automatically optimized for browser storage.
                      </p>
                      <input
                        ref={productFileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          handleProductImageUpload(e.target.files?.[0]);
                          e.target.value = '';
                        }}
                        className="sr-only"
                      />
                      <button
                        type="button"
                        onClick={() => productFileInputRef.current?.click()}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-[#1A1A1A] text-[#FAF9F6] text-xs font-medium tracking-[0.1em] uppercase hover:bg-[#2E2A25] transition-colors cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5 text-[#C5A880]" />
                        <span>{image ? 'Replace Photo' : 'Choose Photo'}</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Name & Price */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="prod-name"
                      className="block text-xs font-medium tracking-[0.12em] uppercase text-[#1A1A1A]/75 mb-1.5"
                    >
                      Product Name
                    </label>
                    <input
                      id="prod-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Aurelia Draped Silk Gown"
                      className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#1A1A1A]/15 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="prod-price"
                      className="block text-xs font-medium tracking-[0.12em] uppercase text-[#1A1A1A]/75 mb-1.5"
                    >
                      Price (USD)
                    </label>
                    <input
                      id="prod-price"
                      type="number"
                      min="1"
                      step="1"
                      required
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder="890"
                      className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#1A1A1A]/15 text-sm text-[#1A1A1A] tabular-nums focus:outline-none focus:border-[#1A1A1A]"
                    />
                  </div>
                </div>

                {/* Category & Sizes */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="prod-category"
                      className="block text-xs font-medium tracking-[0.12em] uppercase text-[#1A1A1A]/75 mb-1.5"
                    >
                      Category
                    </label>
                    <select
                      id="prod-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value as ProductCategory)}
                      className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#1A1A1A]/15 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                    >
                      {PRODUCT_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block text-xs font-medium tracking-[0.12em] uppercase text-[#1A1A1A]/75 mb-1.5">
                      Available Sizes
                    </span>
                    <div className="flex items-center gap-2">
                      {GARMENT_SIZES.map((size) => {
                        const selected = sizes.includes(size);
                        return (
                          <button
                            key={size}
                            type="button"
                            onClick={() => toggleSize(size)}
                            aria-pressed={selected}
                            className={`flex-1 h-10 text-xs font-medium tracking-[0.08em] uppercase border transition-colors cursor-pointer ${
                              selected
                                ? 'bg-[#1A1A1A] text-[#FAF9F6] border-[#1A1A1A]'
                                : 'bg-[#FAF9F6] text-[#1A1A1A]/65 border-[#1A1A1A]/15 hover:border-[#1A1A1A]'
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label
                    htmlFor="prod-desc"
                    className="block text-xs font-medium tracking-[0.12em] uppercase text-[#1A1A1A]/75 mb-1.5"
                  >
                    Description
                  </label>
                  <textarea
                    id="prod-desc"
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Fabric composition, silhouette notes, and atelier details..."
                    className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#1A1A1A]/15 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>

                {productError && (
                  <p className="text-xs font-medium text-[#8B261D] bg-[#8B261D]/8 border border-[#8B261D]/20 px-3 py-2">
                    {productError}
                  </p>
                )}

                {productNotice && (
                  <p className="text-xs font-medium text-[#1A1A1A] bg-[#C5A880]/20 border border-[#C5A880]/40 px-3 py-2 flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#A6885E]" />
                    <span>{productNotice}</span>
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#1A1A1A] text-[#FAF9F6] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#2E2A25] transition-colors cursor-pointer"
                >
                  {editingProduct ? 'Save Garment Changes' : 'Add Garment to Storefront'}
                </button>
              </form>

              {/* Existing Products List */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-medium tracking-[0.14em] uppercase text-[#1A1A1A]/65">
                    Current Catalog ({products.length})
                  </h3>
                </div>
                <ul className="divide-y divide-[#1A1A1A]/10 border border-[#1A1A1A]/12 bg-white">
                  {products.map((item) => (
                    <li
                      key={item.id}
                      className="p-3.5 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-12 h-16 bg-[#F2EFE9] shrink-0 overflow-hidden">
                          <SafeImage
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-editorial text-lg text-[#1A1A1A] truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#1A1A1A]/60 tabular-nums">
                            {item.category} · {formatCurrency(item.price)} ·{' '}
                            {item.sizes.join('/')}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onEditProduct(item)}
                          aria-label={`Edit ${item.name}`}
                          className="p-2 text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-[#1A1A1A]/5 transition-colors cursor-pointer"
                        >
                          <Pencil className="w-4 h-4" strokeWidth={1.6} />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteProduct(item.id)}
                          aria-label={`Delete ${item.name}`}
                          className="p-2 text-[#1A1A1A]/60 hover:text-[#8B261D] hover:bg-[#8B261D]/5 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" strokeWidth={1.6} />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {/* TAB 2: HERO BANNER */}
          {activeTab === 'hero' && (
            <form
              onSubmit={handleHeroTextSave}
              className="bg-white border border-[#1A1A1A]/12 p-5 sm:p-6 space-y-5"
            >
              <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-3">
                <h3 className="font-editorial text-2xl text-[#1A1A1A]">
                  Homepage Hero Banner
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    onResetHero();
                    setHeroNotice('Hero banner restored to default.');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.08em] uppercase text-[#1A1A1A]/65 hover:text-[#1A1A1A] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Default</span>
                </button>
              </div>

              <div className="aspect-[16/9] w-full bg-[#1A1A1A] overflow-hidden relative">
                <SafeImage
                  src={heroDraft.image}
                  alt="Hero banner preview"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-[#FAF9F6]">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#C5A880]">
                    {heroDraft.eyebrow}
                  </p>
                  <p className="font-editorial text-xl leading-tight">
                    {heroDraft.headline}
                  </p>
                </div>
              </div>

              <div>
                <input
                  ref={heroFileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    handleHeroImageUpload(e.target.files?.[0]);
                    e.target.value = '';
                  }}
                  className="sr-only"
                />
                <button
                  type="button"
                  onClick={() => heroFileInputRef.current?.click()}
                  className="w-full py-3 bg-[#F2EFE9] border border-[#1A1A1A]/20 text-[#1A1A1A] text-xs font-semibold tracking-[0.12em] uppercase hover:bg-[#EAE4D8] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Upload className="w-4 h-4 text-[#A6885E]" />
                  <span>
                    {isReadingHeroImg
                      ? 'Processing Hero Banner...'
                      : 'Upload Custom Hero Banner Image'}
                  </span>
                </button>
              </div>

              <div className="space-y-4 pt-2">
                <div>
                  <label
                    htmlFor="hero-eyebrow"
                    className="block text-xs font-medium tracking-[0.12em] uppercase text-[#1A1A1A]/75 mb-1.5"
                  >
                    Season Kicker
                  </label>
                  <input
                    id="hero-eyebrow"
                    type="text"
                    value={heroDraft.eyebrow}
                    onChange={(e) =>
                      setHeroDraft((prev) => ({ ...prev, eyebrow: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#1A1A1A]/15 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="hero-headline"
                    className="block text-xs font-medium tracking-[0.12em] uppercase text-[#1A1A1A]/75 mb-1.5"
                  >
                    Campaign Headline
                  </label>
                  <input
                    id="hero-headline"
                    type="text"
                    value={heroDraft.headline}
                    onChange={(e) =>
                      setHeroDraft((prev) => ({ ...prev, headline: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#1A1A1A]/15 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="hero-subheadline"
                    className="block text-xs font-medium tracking-[0.12em] uppercase text-[#1A1A1A]/75 mb-1.5"
                  >
                    Editorial Subheadline
                  </label>
                  <textarea
                    id="hero-subheadline"
                    rows={2}
                    value={heroDraft.subheadline}
                    onChange={(e) =>
                      setHeroDraft((prev) => ({ ...prev, subheadline: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#1A1A1A]/15 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>
              </div>

              {heroError && (
                <p className="text-xs font-medium text-[#8B261D] bg-[#8B261D]/8 border border-[#8B261D]/20 px-3 py-2">
                  {heroError}
                </p>
              )}

              {heroNotice && (
                <p className="text-xs font-medium text-[#1A1A1A] bg-[#C5A880]/20 border border-[#C5A880]/40 px-3 py-2 flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#A6885E]" />
                  <span>{heroNotice}</span>
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 bg-[#1A1A1A] text-[#FAF9F6] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#2E2A25] transition-colors cursor-pointer"
              >
                Save Hero Copy
              </button>
            </form>
          )}

          {/* TAB 3: EXPORT / IMPORT JSON BACKUP */}
          {activeTab === 'backup' && (
            <div className="space-y-6">
              <div className="bg-white border border-[#1A1A1A]/12 p-5 sm:p-6 space-y-4">
                <h3 className="font-editorial text-2xl text-[#1A1A1A]">
                  Backup &amp; Migrate Catalog
                </h3>
                <p className="text-sm text-[#1A1A1A]/75 leading-relaxed">
                  Your uploaded product photos, custom hero banner, and catalog entries are stored in your browser&apos;s local storage. Export a JSON backup at any time to preserve your media permanently or transfer it to another browser or live site.
                </p>

                <div className="bg-[#FAF9F6] border border-[#1A1A1A]/10 px-4 py-3 flex items-center justify-between text-xs text-[#1A1A1A]/75">
                  <span>Browser Storage Used</span>
                  <span className="font-medium tabular-nums text-[#1A1A1A]">
                    {storageKB.toLocaleString()} KB · {products.length} products
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      exportCatalogJson(hero, products);
                      setBackupNotice('Catalog JSON backup downloaded.');
                      setBackupError(null);
                    }}
                    className="py-3.5 px-4 bg-[#1A1A1A] text-[#FAF9F6] text-xs font-semibold tracking-[0.12em] uppercase hover:bg-[#2E2A25] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-[#C5A880]" />
                    <span>Export / Backup Catalog</span>
                  </button>

                  <input
                    ref={importFileInputRef}
                    type="file"
                    accept="application/json,.json"
                    onChange={(e) => {
                      handleImportJson(e.target.files?.[0]);
                      e.target.value = '';
                    }}
                    className="sr-only"
                  />
                  <button
                    type="button"
                    onClick={() => importFileInputRef.current?.click()}
                    className="py-3.5 px-4 bg-white text-[#1A1A1A] border border-[#1A1A1A]/25 text-xs font-semibold tracking-[0.12em] uppercase hover:border-[#1A1A1A] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Upload className="w-4 h-4 text-[#A6885E]" />
                    <span>Import Catalog (JSON)</span>
                  </button>
                </div>

                {backupError && (
                  <p className="text-xs font-medium text-[#8B261D] bg-[#8B261D]/8 border border-[#8B261D]/20 px-3 py-2">
                    {backupError}
                  </p>
                )}

                {backupNotice && (
                  <p className="text-xs font-medium text-[#1A1A1A] bg-[#C5A880]/20 border border-[#C5A880]/40 px-3 py-2 flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#A6885E]" />
                    <span>{backupNotice}</span>
                  </p>
                )}
              </div>

              <div className="bg-white border border-[#1A1A1A]/12 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h4 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1A1A1A]">
                    Restore Editorial Demo Catalog
                  </h4>
                  <p className="text-xs text-[#1A1A1A]/60 mt-1">
                    Replaces local edits with the original 6 Medra Collection pieces.
                  </p>
                </div>

                {confirmResetDemo ? (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        onResetAllDemo();
                        setConfirmResetDemo(false);
                        setBackupNotice('Restored default Medra Collection catalog.');
                      }}
                      className="px-3.5 py-2 bg-[#8B261D] text-white text-xs font-medium uppercase tracking-wider cursor-pointer"
                    >
                      Confirm Reset
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmResetDemo(false)}
                      className="px-3 py-2 border border-[#1A1A1A]/20 text-xs text-[#1A1A1A] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmResetDemo(true)}
                    className="px-4 py-2 border border-[#1A1A1A]/20 text-xs font-medium tracking-[0.1em] uppercase text-[#1A1A1A]/80 hover:border-[#8B261D] hover:text-[#8B261D] transition-colors shrink-0 cursor-pointer"
                  >
                    Reset to Default
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
