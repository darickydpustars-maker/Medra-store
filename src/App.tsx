import { useEffect, useState } from 'react';
import { Download, ImagePlus, Plus, Settings2, X } from 'lucide-react';
import { AdminDrawer, AdminTab } from './components/AdminDrawer';
import { CartDrawer } from './components/CartDrawer';
import { CollectionSection } from './components/CollectionSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LookbookSection } from './components/LookbookSection';
import { Navbar } from './components/Navbar';
import { ProductDetailModal } from './components/ProductDetailModal';
import { DEFAULT_HERO, DEFAULT_PRODUCTS } from './data/defaultCatalog';
import { CartItem, GarmentSize, HeroConfig, Product } from './types';
import { exportCatalogJson, STORAGE_KEYS } from './utils/imageStorage';

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [products, setProducts] = useState<Product[]>(() =>
    loadFromStorage<Product[]>(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS)
  );
  const [hero, setHero] = useState<HeroConfig>(() =>
    loadFromStorage<HeroConfig>(STORAGE_KEYS.HERO, DEFAULT_HERO)
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadFromStorage<CartItem[]>(STORAGE_KEYS.CART, [])
  );
  const [isAdminMode, setIsAdminMode] = useState<boolean>(() =>
    loadFromStorage<boolean>(STORAGE_KEYS.ADMIN_MODE, false)
  );

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminDrawerOpen, setIsAdminDrawerOpen] = useState(false);
  const [adminTab, setAdminTab] = useState<AdminTab>('products');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [storageWarning, setStorageWarning] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
      setStorageWarning(null);
    } catch {
      setStorageWarning(
        'Browser storage limit reached. Export a JSON backup and remove unused high-resolution photos.'
      );
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.HERO, JSON.stringify(hero));
    } catch {
      setStorageWarning(
        'Browser storage limit reached while saving hero banner. Try a smaller image or export a backup.'
      );
    }
  }, [hero]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {
      // Ignore cart storage quota issues
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ADMIN_MODE, JSON.stringify(isAdminMode));
    } catch {
      // Ignore
    }
  }, [isAdminMode]);

  const handleAddToCart = (product: Product, size: GarmentSize) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.productId === product.id && item.size === size
      );
      if (existingIdx > -1) {
        const next = [...prev];
        next[existingIdx] = {
          ...next[existingIdx],
          quantity: next[existingIdx].quantity + 1,
        };
        return next;
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          category: product.category,
          size,
          quantity: 1,
        },
      ];
    });
  };

  const handleQuickAdd = (product: Product) => {
    handleAddToCart(product, product.sizes[0] || 'M');
    setIsCartOpen(true);
  };

  const handleUpdateCartQty = (
    productId: string,
    size: GarmentSize,
    delta: number
  ) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string, size: GarmentSize) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.size === size)
      )
    );
  };

  const handleSaveProduct = (item: Product, isNew: boolean) => {
    setProducts((prev) =>
      isNew
        ? [item, ...prev]
        : prev.map((existing) => (existing.id === item.id ? item : existing))
    );
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((item) => item.id !== productId));
    if (editingProduct?.id === productId) {
      setEditingProduct(null);
    }
  };

  const handleToggleAdminMode = () => {
    setIsAdminMode((prev) => {
      const next = !prev;
      if (next) {
        setAdminTab('products');
        setIsAdminDrawerOpen(true);
      } else {
        setIsAdminDrawerOpen(false);
      }
      return next;
    });
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1A1A1A]">
      <Navbar cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />

      {/* Store Manager Workspace Toolbar (Only visible when Admin Mode is active) */}
      {isAdminMode && (
        <div className="bg-[#1A1A1A] text-[#FAF9F6] border-b border-[#C5A880]/30">
          <div className="max-w-7xl mx-auto px-6 md:px-10 py-2.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs tracking-[0.1em] uppercase">
              <Settings2 className="w-3.5 h-3.5 text-[#C5A880]" />
              <span className="font-medium">Store Manager Mode Active</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setEditingProduct(null);
                  setAdminTab('products');
                  setIsAdminDrawerOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#C5A880] text-[#1A1A1A] text-xs font-semibold tracking-[0.08em] uppercase hover:bg-[#D4BA94] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Product</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setAdminTab('hero');
                  setIsAdminDrawerOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#FAF9F6]/25 text-[#FAF9F6] text-xs font-medium tracking-[0.08em] uppercase hover:border-[#C5A880] transition-colors cursor-pointer whitespace-nowrap"
              >
                <ImagePlus className="w-3.5 h-3.5 text-[#C5A880]" />
                <span>Hero Banner</span>
              </button>

              <button
                type="button"
                onClick={() => exportCatalogJson(hero, products)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#FAF9F6]/25 text-[#FAF9F6] text-xs font-medium tracking-[0.08em] uppercase hover:border-[#C5A880] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 text-[#C5A880]" />
                <span>Export JSON</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setAdminTab('backup');
                  setIsAdminDrawerOpen(true);
                }}
                className="px-3 py-1.5 border border-[#FAF9F6]/25 text-[#FAF9F6] text-xs font-medium tracking-[0.08em] uppercase hover:border-[#C5A880] transition-colors cursor-pointer whitespace-nowrap"
              >
                Import / Studio
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsAdminMode(false);
                  setIsAdminDrawerOpen(false);
                }}
                aria-label="Exit Store Manager"
                className="p-1.5 text-[#FAF9F6]/65 hover:text-[#FAF9F6] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {storageWarning && (
        <div className="bg-[#8B261D] text-white text-xs px-6 py-2.5 text-center">
          {storageWarning}
        </div>
      )}

      <main className="flex-1">
        <HeroSection
          hero={hero}
          isAdminMode={isAdminMode}
          onEditHero={() => {
            setAdminTab('hero');
            setIsAdminDrawerOpen(true);
          }}
        />

        <CollectionSection
          products={products}
          isAdminMode={isAdminMode}
          onSelectProduct={(p) => setSelectedProduct(p)}
          onQuickAdd={handleQuickAdd}
          onEditProduct={(p) => {
            setEditingProduct(p);
            setAdminTab('products');
            setIsAdminDrawerOpen(true);
          }}
          onDeleteProduct={handleDeleteProduct}
          onAddNewProduct={() => {
            setEditingProduct(null);
            setAdminTab('products');
            setIsAdminDrawerOpen(true);
          }}
        />

        <LookbookSection
          products={products}
          onSelectProduct={(p) => setSelectedProduct(p)}
        />
      </main>

      <Footer
        isAdminMode={isAdminMode}
        onToggleAdminMode={handleToggleAdminMode}
        onOpenAdminPanel={() => setIsAdminDrawerOpen(true)}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
      />

      <AdminDrawer
        isOpen={isAdminDrawerOpen}
        activeTab={adminTab}
        onChangeTab={setAdminTab}
        onClose={() => setIsAdminDrawerOpen(false)}
        products={products}
        editingProduct={editingProduct}
        onClearEditing={() => setEditingProduct(null)}
        onSaveProduct={handleSaveProduct}
        onEditProduct={(p) => {
          setEditingProduct(p);
          setAdminTab('products');
        }}
        onDeleteProduct={handleDeleteProduct}
        hero={hero}
        onSaveHero={setHero}
        onResetHero={() => setHero(DEFAULT_HERO)}
        onImportCatalog={(payload) => {
          setProducts(payload.products);
          if (payload.hero) {
            setHero(payload.hero);
          }
        }}
        onResetAllDemo={() => {
          setProducts(DEFAULT_PRODUCTS);
          setHero(DEFAULT_HERO);
          setEditingProduct(null);
        }}
      />
    </div>
  );
}
