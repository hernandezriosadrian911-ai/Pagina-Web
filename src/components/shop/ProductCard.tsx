import { AlertTriangle, Check, ShieldAlert } from 'lucide-react';
import type { Product } from '@/types';
import { formatMXN, effectivePrice } from '@/data/products';
import { ProductArt } from '@/data/productArt';

interface ProductCardProps {
  product: Product;
  onView: (product: Product) => void;
  onAdd: (product: Product) => void;
}

export default function ProductCard({ product, onView, onAdd }: ProductCardProps) {
  const hasPromo = product.promoPrice !== undefined;

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-navy/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10">
      <div className="relative h-40 bg-gradient-to-br from-mist to-white">
        <ProductArt kind={product.art} tint={product.tint} className="h-full w-full p-2" />
        {product.promoLabel && (
          <span className="absolute left-3 top-3 rounded-full bg-electric px-3 py-1 text-xs font-semibold text-white shadow">
            {product.promoLabel}
          </span>
        )}
        {product.bestSeller && !product.promoLabel && (
          <span className="absolute left-3 top-3 rounded-full bg-cyanx px-3 py-1 text-xs font-semibold text-navy shadow">
            Más vendido
          </span>
        )}
        <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-navy/70 shadow-sm">
          {product.stock > 0 ? `Disponible: ${product.stock}` : 'Agotado'}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-electric">
          {product.brand}
        </span>
        <h3 className="font-display text-base font-bold leading-snug text-navy">{product.name}</h3>
        <p className="line-clamp-2 text-sm text-navy/60">{product.description}</p>

        {product.requiresPrescription && (
          <div className="mt-1 flex items-start gap-2 rounded-lg bg-amber-50 px-3 py-2 text-xs font-medium text-amber-700 ring-1 ring-amber-200">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
            Requiere receta médica
          </div>
        )}

        <div className="mt-auto flex items-end justify-between pt-3">
          <div>
            {hasPromo && (
              <span className="mr-2 text-sm text-navy/40 line-through">{formatMXN(product.price)}</span>
            )}
            <span className="font-display text-xl font-bold text-navy">
              {formatMXN(effectivePrice(product))}
            </span>
          </div>
        </div>

        <div className="mt-2 flex gap-2">
          <button
            onClick={() => onView(product)}
            className="flex-1 rounded-xl border border-electric/30 bg-electric/5 px-3 py-2 text-sm font-semibold text-electric transition hover:bg-electric hover:text-white"
          >
            Ver producto
          </button>
          <button
            onClick={() => onAdd(product)}
            disabled={product.requiresPrescription}
            title={
              product.requiresPrescription
                ? 'Este producto requiere receta y no puede comprarse en línea'
                : 'Agregar al carrito'
            }
            className="flex items-center justify-center gap-2 rounded-xl bg-navy px-3 py-2 text-sm font-semibold text-white transition hover:bg-electric disabled:cursor-not-allowed disabled:bg-navy/20 disabled:text-navy/40"
          >
            {product.requiresPrescription ? (
              <>
                <ShieldAlert className="h-4 w-4" /> Receta
              </>
            ) : (
              <>
                <Check className="h-4 w-4" /> Agregar
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
