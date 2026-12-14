import { useState } from 'react';
import { ArrowLeft, BadgeCheck, CheckCircle2, Mail, MapPin, Phone, User } from 'lucide-react';
import { formatMXN } from '@/data/products';
import { ProductArt } from '@/data/productArt';
import { useCart } from '@/context/CartContext';

interface CheckoutProps {
  onBack: () => void;
  onHome: () => void;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  address: string;
}

const emptyForm: FormState = { name: '', email: '', phone: '', address: '' };

export default function Checkout({ onBack, onHome }: CheckoutProps) {
  const { items, lastOrder, placeOrder, clearOrder } = useCart();
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<FormState>>({});

  const subtotal = items.reduce((sum, i) => sum + (i.product.promoPrice ?? i.product.price) * i.quantity, 0);
  const iva = subtotal * 0.16;
  const total = subtotal + iva;

  const set = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<FormState> = {};
    if (!form.name.trim()) next.name = 'Escribe tu nombre completo';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Escribe un correo válido';
    if (!/^[0-9+\s()-]{7,15}$/.test(form.phone.trim())) next.phone = 'Escribe un teléfono válido';
    if (form.address.trim().length < 10) next.address = 'Incluye calle, número y colonia';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || items.length === 0) return;
    placeOrder({ name: form.name, email: form.email });
  };

  if (lastOrder) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <div className="animate-pop-in rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-navy/5 sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 ring-1 ring-emerald-200">
            <CheckCircle2 className="h-9 w-9 text-emerald-500" />
          </div>
          <h1 className="mt-6 font-display text-2xl font-bold text-navy sm:text-3xl">
            Pedido de demostración confirmado
          </h1>
          <p className="mt-3 text-navy/60">
            Gracias, {lastOrder.name}. Enviamos la confirmación simulada a{' '}
            <strong className="text-navy">{lastOrder.email}</strong>.
          </p>
          <div className="mt-6 rounded-2xl bg-mist p-5 text-left text-sm">
            <div className="flex justify-between py-1">
              <span className="text-navy/60">Folio</span>
              <span className="font-mono font-bold text-electric">{lastOrder.folio}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-navy/60">Total simulado</span>
              <span className="font-bold text-navy">{formatMXN(lastOrder.total)}</span>
            </div>
          </div>
          <p className="mt-6 rounded-xl bg-cyanx/10 p-4 text-xs leading-relaxed text-navy/60 ring-1 ring-cyanx/30">
            Este pedido es una simulación con fines de demostración. No se realizó ningún cobro ni
            se solicitó información bancaria.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              onClick={() => {
                clearOrder();
                onHome();
              }}
              className="rounded-2xl bg-electric px-8 py-3 font-semibold text-white transition hover:bg-electric-dark"
            >
              Volver al inicio
            </button>
            <button
              onClick={() => {
                clearOrder();
                onBack();
              }}
              className="rounded-2xl px-8 py-3 font-semibold text-electric ring-1 ring-electric/30 transition hover:bg-electric/5"
            >
              Seguir comprando
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-display text-2xl font-bold text-navy">Tu carrito está vacío</h1>
        <p className="mt-2 text-navy/60">Agrega productos antes de continuar con la compra.</p>
        <button
          onClick={onBack}
          className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-electric px-8 py-3 font-semibold text-white transition hover:bg-electric-dark"
        >
          <ArrowLeft className="h-5 w-5" /> Ir al catálogo
        </button>
      </div>
    );
  }

  const inputClass = (hasError: boolean) =>
    `w-full rounded-xl bg-white py-3 pl-11 pr-4 text-sm outline-none ring-1 transition ${
      hasError
        ? 'ring-2 ring-red-400'
        : 'ring-navy/10 focus:ring-2 focus:ring-electric'
    }`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <button
        onClick={onBack}
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-navy/60 transition hover:text-electric"
      >
        <ArrowLeft className="h-4 w-4" /> Volver al catálogo
      </button>

      <h1 className="font-display text-3xl font-extrabold text-navy">Finalizar compra</h1>
      <p className="mt-2 text-sm text-navy/60">
        Proceso de compra simulado: no se realizarán cobros reales ni se solicitarán datos
        bancarios.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-8 lg:grid-cols-5">
        {/* Datos del cliente */}
        <div className="space-y-5 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-navy/5 lg:col-span-3 sm:p-8">
          <h2 className="font-display text-lg font-bold text-navy">Datos del cliente</h2>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-navy">Nombre completo</label>
            <div className="relative">
              <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/40" />
              <input
                value={form.name}
                onChange={set('name')}
                placeholder="María López Hernández"
                className={inputClass(!!errors.name)}
              />
            </div>
            {errors.name && <p className="mt-1 text-xs font-medium text-red-500">{errors.name}</p>}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-navy">Correo electrónico</label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/40" />
              <input
                type="email"
                value={form.email}
                onChange={set('email')}
                placeholder="maria@ejemplo.com"
                className={inputClass(!!errors.email)}
              />
            </div>
            {errors.email && <p className="mt-1 text-xs font-medium text-red-500">{errors.email}</p>}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-navy">Teléfono</label>
            <div className="relative">
              <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/40" />
              <input
                type="tel"
                value={form.phone}
                onChange={set('phone')}
                placeholder="55 1234 5678"
                className={inputClass(!!errors.phone)}
              />
            </div>
            {errors.phone && <p className="mt-1 text-xs font-medium text-red-500">{errors.phone}</p>}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-navy">Dirección de entrega</label>
            <div className="relative">
              <MapPin className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-navy/40" />
              <textarea
                value={form.address}
                onChange={set('address')}
                rows={3}
                placeholder="Calle, número exterior, colonia, ciudad y código postal"
                className={`${inputClass(!!errors.address)} resize-none`}
              />
            </div>
            {errors.address && (
              <p className="mt-1 text-xs font-medium text-red-500">{errors.address}</p>
            )}
          </div>

          <div className="flex items-start gap-3 rounded-xl bg-cyanx/10 p-4 text-xs leading-relaxed text-navy/70 ring-1 ring-cyanx/30">
            <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
            Pedido de demostración: la información que capturas no se guarda ni se comparte, y no
            se solicita ningún método de pago.
          </div>
        </div>

        {/* Resumen */}
        <div className="h-fit rounded-3xl bg-white p-6 shadow-sm ring-1 ring-navy/5 lg:col-span-2 sm:p-8">
          <h2 className="font-display text-lg font-bold text-navy">Resumen del pedido</h2>
          <div className="mt-5 space-y-4">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="flex items-center gap-3">
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-mist ring-1 ring-navy/5">
                  <ProductArt kind={product.art} tint={product.tint} className="h-full w-full" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold leading-snug text-navy">{product.name}</p>
                  <p className="text-xs text-navy/50">
                    {quantity} × {formatMXN(product.promoPrice ?? product.price)}
                  </p>
                </div>
                <p className="text-sm font-bold text-navy">
                  {formatMXN((product.promoPrice ?? product.price) * quantity)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-2 border-t border-dashed border-navy/10 pt-5 text-sm">
            <div className="flex justify-between text-navy/60">
              <span>Subtotal</span>
              <span>{formatMXN(subtotal)}</span>
            </div>
            <div className="flex justify-between text-navy/60">
              <span>IVA (16%)</span>
              <span>{formatMXN(iva)}</span>
            </div>
            <div className="flex justify-between pt-2 font-display text-xl font-bold text-navy">
              <span>Total</span>
              <span>{formatMXN(total)}</span>
            </div>
          </div>

          <button
            type="submit"
            className="mt-6 w-full rounded-2xl bg-electric py-4 font-semibold text-white shadow-lg shadow-electric/25 transition hover:bg-electric-dark"
          >
            Confirmar pedido de demostración
          </button>
          <p className="mt-3 text-center text-xs text-navy/40">
            Los medicamentos que requieren receta se entregan únicamente presentando receta vigente.
          </p>
        </div>
      </form>
    </div>
  );
}
