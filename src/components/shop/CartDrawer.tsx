import { Minus, Plus, ShieldAlert, ShoppingBasket, Trash2, ArrowRight } from 'lucide-react';
import { effectivePrice, formatMXN } from '@/data/products';
import { ProductArt } from '@/data/productArt';
import { useCart } from '@/context/CartContext';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export default function CartDrawer({ open, onClose, onCheckout }: CartDrawerProps) {
  const { items, subtotal, updateQuantity, removeFromCart, clearCart } = useCart();

  if (!open) return null;

  const iva = subtotal * 0.16;
  const total = subtotal + iva;
  const anyPrescription = items.some((i) => i.product.requiresPrescription);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-ink/50 backdrop-blur-sm" onClick={onClose}>
      <aside
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between border-b border-navy/5 px-6 py-5">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-navy">
            <ShoppingBasket className="h-5 w-5 text-electric" /> Tu carrito
          </h2>
          <button
            onClick={onClose}
            className="rounded-full px-3 py-1 text-sm font-medium text-navy/50 transition hover:bg-mist hover:text-navy"
          >
            Cerrar
          </button>
        </header>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
            <ShoppingBasket className="h-12 w-12 text-navy/15" />
            <p className="font-semibold text-navy">Tu carrito está vacío</p>
            <p className="text-sm text-navy/50">Agrega productos para continuar con tu compra.</p>
            <button
              onClick={onClose}
              className="mt-2 rounded-xl bg-electric px-6 py-2.5 font-semibold text-white transition hover:bg-electric-dark"
            >
              Seguir comprando
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex gap-3 rounded-2xl bg-mist/60 p-3">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-navy/5">
                    <ProductArt kind={product.art} tint={product.tint} className="h-full w-full" />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <p className="text-sm font-semibold leading-snug text-navy">{product.name}</p>
                    <p className="text-xs text-navy/50">{product.brand}</p>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center rounded-lg bg-white ring-1 ring-navy/10">
                        <button
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="p-1.5 text-navy/50 transition hover:text-electric"
                          aria-label="Disminuir"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold">{quantity}</span>
                        <button
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="p-1.5 text-navy/50 transition hover:text-electric"
                          aria-label="Aumentar"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="font-display text-sm font-bold text-navy">
                        {formatMXN(effectivePrice(product) * quantity)}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(product.id)}
                    className="self-start rounded-lg p-1.5 text-navy/30 transition hover:bg-red-50 hover:text-red-500"
                    aria-label={`Eliminar ${product.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
              <button
                onClick={clearCart}
                className="text-xs font-medium text-navy/40 underline-offset-4 transition hover:text-red-500 hover:underline"
              >
                Vaciar carrito
              </button>
            </div>

            <footer className="space-y-3 border-t border-navy/5 px-6 py-5">
              <div className="flex justify-between text-sm text-navy/60">
                <span>Subtotal</span>
                <span>{formatMXN(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm text-navy/60">
                <span>IVA (16%)</span>
                <span>{formatMXN(iva)}</span>
              </div>
              <div className="flex justify-between border-t border-dashed border-navy/10 pt-3 font-display text-lg font-bold text-navy">
                <span>Total</span>
                <span>{formatMXN(total)}</span>
              </div>
              {anyPrescription && (
                <div className="flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-xs text-amber-700 ring-1 ring-amber-200">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                  Tu carrito incluye medicamentos de receta. Recuerda presentarla al recibir tu
                  pedido en sucursal.
                </div>
              )}
              <button
                onClick={onCheckout}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-electric py-4 font-semibold text-white shadow-lg shadow-electric/25 transition hover:bg-electric-dark"
              >
                Continuar con la compra <ArrowRight className="h-5 w-5" />
              </button>
              <p className="text-center text-xs text-navy/40">
                Compra simulada: no se realizarán cobros reales.
              </p>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
