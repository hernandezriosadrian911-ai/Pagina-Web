import { useMemo, useState } from 'react';
import { Filter, Search, SlidersHorizontal } from 'lucide-react';
import type { CategoryId, Product } from '@/types';
import { categories, products } from '@/data/products';
import ProductCard from './ProductCard';

interface CatalogProps {
  onView: (product: Product) => void;
  onAdd: (product: Product) => void;
  initialCategory: CategoryId | 'all';
  initialQuery?: string;
}

type SortOption = 'default' | 'price-asc' | 'price-desc';

export default function Catalog({ onView, onAdd, initialCategory, initialQuery = '' }: CatalogProps) {
  const [category, setCategory] = useState<CategoryId | 'all'>(initialCategory);
  const [query, setQuery] = useState(initialQuery);
  const [sort, setSort] = useState<SortOption>('default');

  const filtered = useMemo(() => {
    let list = products.slice();
    if (category !== 'all') list = list.filter((p) => p.category === category);
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q)
      );
    }
    if (sort === 'price-asc') list.sort((a, b) => (a.promoPrice ?? a.price) - (b.promoPrice ?? b.price));
    if (sort === 'price-desc') list.sort((a, b) => (b.promoPrice ?? b.price) - (a.promoPrice ?? a.price));
    return list;
  }, [category, query, sort]);

  const selectCategory = (id: CategoryId | 'all') => setCategory(id);

  const tabs: { id: CategoryId | 'all'; label: string }[] = [
    { id: 'all', label: 'Todos' },
    ...categories.map((c) => ({ id: c.id as CategoryId | 'all', label: c.name })),
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-extrabold text-navy">Catálogo de productos</h1>
        <p className="mt-2 text-navy/60">
          Productos de demostración con precios en pesos mexicanos (MXN).
        </p>
      </div>

      {/* Barra de búsqueda y orden */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-navy/40" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por nombre, marca o síntoma..."
            className="w-full rounded-2xl bg-white py-3.5 pl-12 pr-4 text-sm shadow-sm ring-1 ring-navy/10 outline-none transition focus:ring-2 focus:ring-electric"
          />
        </div>
        <div className="relative">
          <SlidersHorizontal className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-navy/40" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="w-full appearance-none rounded-2xl bg-white py-3.5 pl-12 pr-10 text-sm font-medium shadow-sm ring-1 ring-navy/10 outline-none transition focus:ring-2 focus:ring-electric"
          >
            <option value="default">Orden sugerido</option>
            <option value="price-asc">Precio: menor a mayor</option>
            <option value="price-desc">Precio: mayor a menor</option>
          </select>
        </div>
      </div>

      {/* Filtros de categoría */}
      <div className="mb-8 flex items-center gap-2 overflow-x-auto pb-2">
        <Filter className="h-4 w-4 shrink-0 text-navy/40" />
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => selectCategory(tab.id)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
              category === tab.id
                ? 'bg-electric text-white shadow-md shadow-electric/30'
                : 'bg-white text-navy/70 ring-1 ring-navy/10 hover:text-electric'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Resultados */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white py-20 text-center shadow-sm ring-1 ring-navy/5">
          <Search className="mx-auto h-10 w-10 text-navy/20" />
          <p className="mt-4 font-semibold text-navy">Sin resultados</p>
          <p className="mt-1 text-sm text-navy/50">
            No encontramos productos para "{query}". Prueba con otro término.
          </p>
        </div>
      ) : (
        <>
          <p className="mb-4 text-sm text-navy/50">
            {filtered.length} producto{filtered.length !== 1 ? 's' : ''}
          </p>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} onView={onView} onAdd={onAdd} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
