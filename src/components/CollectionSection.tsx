import { useMemo, useState } from 'react';
import { Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import { PRODUCT_CATEGORIES, Product, ProductCategory } from '../types';
import { formatCurrency } from '../utils/imageStorage';
import { SafeImage } from './SafeImage';

interface CollectionSectionProps {
  products: Product[];
  isAdminMode: boolean;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onAddNewProduct: () => void;
}

type CategoryFilter = 'All' | ProductCategory;

export function CollectionSection({
  products,
  isAdminMode,
  onSelectProduct,
  onQuickAdd,
  onEditProduct,
  onDeleteProduct,
  onAddNewProduct,
}: CollectionSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return products.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  const filterOptions: CategoryFilter[] = ['All', ...PRODUCT_CATEGORIES];

  return (
    <section
      id="collection"
      className="py-20 md:py-28 bg-[#FAF9F6] border-b border-[#1A1A1A]/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#1A1A1A]/10">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#A6885E] mb-3">
              Curated Wardrobe
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium text-[#1A1A1A] tracking-[-0.01em] text-balance">
              The Ready-to-Wear Collection
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            {/* Search Input */}
            <div className="relative min-w-[230px]">
              <Search
                className="w-4 h-4 text-[#1A1A1A]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.6}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search silhouettes..."
                aria-label="Search products"
                className="w-full pl-10 pr-8 py-2.5 bg-white border border-[#1A1A1A]/15 text-sm text-[#1A1A1A] placeholder:text-[#1A1A1A]/45 focus:outline-none focus:border-[#1A1A1A] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#1A1A1A]/45 hover:text-[#1A1A1A] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {isAdminMode && (
              <button
                type="button"
                onClick={onAddNewProduct}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#1A1A1A] text-[#FAF9F6] text-xs font-medium tracking-[0.1em] uppercase hover:bg-[#2E2A25] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Plus className="w-4 h-4 text-[#C5A880]" strokeWidth={1.75} />
                <span>Add Piece</span>
              </button>
            )}
          </div>
        </div>

        {/* Interactive Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter collection by category"
          className="flex items-center gap-2 overflow-x-auto py-6 border-b border-[#1A1A1A]/10"
        >
          {filterOptions.map((category) => {
            const isActive = selectedCategory === category;
            const count =
              category === 'All'
                ? products.length
                : products.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#1A1A1A] text-[#FAF9F6]'
                    : 'bg-transparent text-[#1A1A1A]/65 hover:text-[#1A1A1A] hover:bg-[#1A1A1A]/5'
                }`}
              >
                {category} <span className="tabular-nums opacity-65 ml-1">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center border border-[#1A1A1A]/10 bg-[#F2EFE9]/50 mt-10 px-6">
            <p className="font-editorial text-2xl text-[#1A1A1A] mb-2">
              No pieces match this selection
            </p>
            <p className="text-sm text-[#1A1A1A]/65 mb-6">
              Adjust your category filter or search term, or add a new garment in Store Manager.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="px-6 py-2.5 bg-[#1A1A1A] text-[#FAF9F6] text-xs font-medium tracking-[0.12em] uppercase hover:bg-[#2E2A25] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 mt-10">
            {filteredProducts.map((product) => {
              const isConfirmingDelete = confirmDeleteId === product.id;

              return (
                <article
                  key={product.id}
                  className="group flex flex-col"
                >
                  {/* Image Container */}
                  <div className="relative aspect-[3/4] w-full bg-[#F2EFE9] overflow-hidden mb-4">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="block w-full h-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5A880]"
                      aria-label={`View details for ${product.name}`}
                    >
                      <SafeImage
                        src={product.image}
                        alt={product.name}
                        fallbackTitle={product.name}
                        className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </button>

                    {/* Quick Add Overlay Button */}
                    {!isAdminMode && (
                      <div className="absolute inset-x-4 bottom-4 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                        <button
                          type="button"
                          onClick={() => onQuickAdd(product)}
                          className="w-full py-2.5 bg-[#FAF9F6]/95 text-[#1A1A1A] text-xs font-medium tracking-[0.12em] uppercase border border-[#1A1A1A]/15 hover:bg-[#1A1A1A] hover:text-[#FAF9F6] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Quick Add — {product.sizes[0] || 'M'}
                        </button>
                      </div>
                    )}

                    {/* Admin Controls */}
                    {isAdminMode && (
                      <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
                        <button
                          type="button"
                          onClick={() => onEditProduct(product)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FAF9F6]/95 text-[#1A1A1A] text-xs font-medium border border-[#1A1A1A]/15 hover:bg-[#1A1A1A] hover:text-[#FAF9F6] transition-colors cursor-pointer"
                          aria-label={`Edit ${product.name}`}
                        >
                          <Pencil className="w-3.5 h-3.5" strokeWidth={1.6} />
                          <span>Edit</span>
                        </button>

                        {isConfirmingDelete ? (
                          <div className="flex items-center gap-1 bg-[#1A1A1A] text-[#FAF9F6] px-2 py-1 text-xs">
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteProduct(product.id);
                                setConfirmDeleteId(null);
                              }}
                              className="px-1.5 py-0.5 text-[#C5A880] hover:underline font-medium cursor-pointer"
                            >
                              Confirm
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-1.5 py-0.5 text-[#FAF9F6]/70 hover:text-[#FAF9F6] cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(product.id)}
                            className="inline-flex items-center justify-center w-8 h-8 bg-[#FAF9F6]/95 text-[#1A1A1A]/80 border border-[#1A1A1A]/15 hover:bg-[#8B261D] hover:text-white hover:border-[#8B261D] transition-colors cursor-pointer"
                            aria-label={`Delete ${product.name}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" strokeWidth={1.6} />
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Clean Metadata (Zero-Pill Discipline) */}
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#1A1A1A]/55 mb-1">
                        {product.category}
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span>{product.sizes.join(' / ')}</span>
                      </p>
                      <h3 className="font-editorial text-xl font-medium text-[#1A1A1A] leading-snug truncate">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="hover:text-[#A6885E] transition-colors text-left cursor-pointer"
                        >
                          {product.name}
                        </button>
                      </h3>
                    </div>

                    <p className="text-[15px] font-medium text-[#1A1A1A] tabular-nums shrink-0">
                      {formatCurrency(product.price)}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
