import { useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, ShieldAlert, ShoppingCart } from 'lucide-react';
import type { Product } from '@/types';
import { effectivePrice, formatMXN } from '@/data/products';
import { ProductArt } from '@/data/productArt';
import { useCart } from '@/context/CartContext';

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
  onGoToCart: () => void;
}

export default function ProductDetail({ product, onClose, onGoToCart }: ProductDetailProps) {
  const { addToCart, showInCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setQuantity(1);
    setAdded(false);
  }, [product.id]);

  const handleAdd = () => {
    addToCart(product, quantity);
    setAdded(true);
  };

  const hasPromo = product.promoPrice !== undefined;

  return (
    <div className="grid gap-0 md:grid-cols-2">
      <div className="relative flex items-center justify-center bg-gradient-to-br from-navy to-navy-light p-8 md:rounded-l-3xl">
        <ProductArt kind={product.art} tint={product.tint} className="h-56 w-full max-w-xs md:h-72" />
        {product.promoLabel && (
          <span className="absolute left-6 top-6 rounded-full bg-cyanx px-4 py-1.5 text-sm font-bold text-navy">
            {product.promoLabel}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-4 p-6 md:p-8">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-electric">
            {product.brand}
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold text-navy">{product.name}</h2>
          <p className="mt-2 text-sm leading-relaxed text-navy/60">{product.description}</p>
        </div>

        <div className="rounded-xl bg-mist p-4 text-sm leading-relaxed text-navy/70">
          {product.details}
        </div>

        {product.requiresPrescription ? (
          <div className="flex items-start gap-3 rounded-xl bg-amber-50 p-4 text-sm text-amber-800 ring-1 ring-amber-200">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" />
            <p>
              <strong>Medicamento que requiere receta.</strong> No está disponible para compra
              directa en línea. Preséntate en cualquiera de nuestras sucursales con tu receta
              médica vigente.
            </p>
          </div>
        ) : (
          <>
            <div className="flex items-end justify-between">
              <div>
                {hasPromo && (
                  <span className="mr-2 text-sm text-navy/40 line-through">
                    {formatMXN(product.price)}
                  </span>
                )}
                <span className="font-display text-3xl font-bold text-navy">
                  {formatMXN(effectivePrice(product))}
                </span>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                {product.stock} en inventario
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center rounded-xl ring-1 ring-navy/10">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-3 text-navy/60 transition hover:text-electric"
                  aria-label="Disminuir cantidad"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  className="p-3 text-navy/60 transition hover:text-electric"
                  aria-label="Aumentar cantidad"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <button
                onClick={handleAdd}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-electric px-5 py-3 font-semibold text-white shadow-lg shadow-electric/25 transition hover:bg-electric-dark"
              >
                {added ? (
                  <>
                    <CheckCircle2 className="h-5 w-5" /> Agregado
                  </>
                ) : (
                  <>
                    <ShoppingCart className="h-5 w-5" /> Agregar al carrito
                  </>
                )}
              </button>
            </div>

            {added && showInCart(product.id) && (
              <button
                onClick={() => {
                  onClose();
                  onGoToCart();
                }}
                className="text-sm font-semibold text-electric underline-offset-4 hover:underline"
              >
                Ir al carrito y finalizar compra
              </button>
            )}
          </>
        )}

        <p className="mt-auto pt-2 text-xs text-navy/40">
          Producto de demostración. Los precios son en pesos mexicanos (MXN) e incluyen impuestos
          donde aplica.
        </p>
      </div>
    </div>
  );
}
