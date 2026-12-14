import { useState } from 'react';
import { ArrowRight, ShieldCheck, Truck, Stethoscope, Clock } from 'lucide-react';
import type { Product } from '@/types';
import { categories, products } from '@/data/products';
import ProductCard from './ProductCard';

interface HomeProps {
  onView: (product: Product) => void;
  onAdd: (product: Product) => void;
  onExplore: () => void;
  onNavigate: (sectionId: string) => void;
}

function SectionTitle({ title, subtitle, action }: { title: string; subtitle?: string; action?: { label: string; onClick: () => void } }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div>
        <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-navy/60">{subtitle}</p>}
      </div>
      {action && (
        <button
          onClick={action.onClick}
          className="flex shrink-0 items-center gap-1 text-sm font-semibold text-electric transition hover:gap-2"
        >
          {action.label} <ArrowRight className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

export default function Home({ onView, onAdd, onExplore, onNavigate }: HomeProps) {
  const featured = products.filter((p) => p.featured).slice(0, 4);
  const bestSellers = products.filter((p) => p.bestSeller).slice(0, 4);
  const promos = products.filter((p) => p.promoPrice !== undefined || p.promoLabel).slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background:
              'radial-gradient(600px 300px at 15% 20%, rgba(0,123,255,0.5), transparent), radial-gradient(500px 260px at 85% 80%, rgba(0,200,240,0.35), transparent)',
          }}
        />
        <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-10 px-4 py-20 sm:px-6 md:flex-row md:py-28">
          <div className="animate-fade-up flex-1 text-center md:text-left">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-cyanx ring-1 ring-cyanx/30">
              <ShieldCheck className="h-4 w-4" /> Farmacia en línea de demostración
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Todo lo que necesitas para cuidar tu salud,{' '}
              <span className="bg-gradient-to-r from-cyanx to-electric bg-clip-text text-transparent">
                en un solo lugar
              </span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/70 md:mx-0 md:text-lg">
              Medicamentos de patente y genéricos, material de curación y cuidado personal con
              entrega a domicilio en toda la zona metropolitana.
            </p>
            <button
              onClick={onExplore}
              className="animate-pulse-glow mt-8 inline-flex items-center gap-2 rounded-2xl bg-electric px-8 py-4 font-semibold text-white shadow-xl shadow-electric/30 transition hover:-translate-y-0.5 hover:bg-cyanx hover:text-navy"
            >
              Explorar productos <ArrowRight className="h-5 w-5" />
            </button>
          </div>

          <div className="animate-fade-up grid flex-1 grid-cols-2 gap-4" style={{ animationDelay: '0.15s' }}>
            {[
              { icon: Truck, title: 'Entrega rápida', text: 'El mismo día en pedidos antes de la 1 pm' },
              { icon: Stethoscope, title: 'Asesoría farmacéutica', text: 'Personal capacitado en cada sucursal' },
              { icon: ShieldCheck, title: 'Productos genuinos', text: 'Caducidad vigente garantizada' },
              { icon: Clock, title: 'Abierto todos los días', text: 'Horario extendido en 5 sucursales' },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10 backdrop-blur transition hover:bg-white/10"
              >
                <item.icon className="h-6 w-6 text-cyanx" />
                <h3 className="mt-3 font-semibold">{item.title}</h3>
                <p className="mt-1 text-xs text-white/60">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Categorías */}
        <section id="categorias" className="py-14">
          <SectionTitle
            title="Categorías principales"
            subtitle="Explora por tipo de producto"
          />
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onNavigate(cat.id)}
                className="group rounded-2xl bg-white p-6 text-left shadow-sm ring-1 ring-navy/5 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${cat.tint}1a` }}
                >
                  <span className="h-6 w-6 rounded-lg" style={{ backgroundColor: cat.tint }} />
                </div>
                <h3 className="mt-4 font-display font-bold text-navy">{cat.name}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-navy/60">{cat.description}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-electric opacity-0 transition group-hover:opacity-100">
                  Ver catálogo <ArrowRight className="h-4 w-4" />
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Destacados */}
        <section id="destacados" className="py-6">
          <SectionTitle
            title="Productos destacados"
            subtitle="Selección de la semana para toda la familia"
            action={{ label: 'Ver todos', onClick: onExplore }}
          />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} onView={onView} onAdd={onAdd} />
            ))}
          </div>
        </section>

        {/* Más vendidos */}
        <section id="mas-vendidos" className="py-10">
          <SectionTitle
            title="Los más vendidos"
            subtitle="Lo que nuestros clientes prefieren"
            action={{ label: 'Ver catálogo', onClick: onExplore }}
          />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {bestSellers.map((p) => (
              <ProductCard key={p.id} product={p} onView={onView} onAdd={onAdd} />
            ))}
          </div>
        </section>

        {/* Promociones */}
        <section className="py-10">
          <div className="overflow-hidden rounded-3xl bg-navy p-8 sm:p-12">
            <div className="mb-8">
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Promociones de la semana
              </h2>
              <p className="mt-1 text-sm text-white/60">
                Precios de demostración con descuentos simulados
              </p>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {promos.map((p) => (
                <ProductCard key={p.id} product={p} onView={onView} onAdd={onAdd} />
              ))}
            </div>
          </div>
        </section>

        {/* Sobre nosotros */}
        <section id="nosotros" className="py-14">
          <div className="grid items-center gap-10 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-navy/5 md:grid-cols-2 sm:p-12">
            <div>
              <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">
                Sobre BioSalud Integral
              </h2>
              <p className="mt-4 leading-relaxed text-navy/70">
                Somos una empresa mexicana dedicada a la venta y distribución de medicamentos,
                material de curación y productos de cuidado personal. Contamos con un almacén
                central y cinco sucursales urbanas para estar cerca de ti.
              </p>
              <p className="mt-3 leading-relaxed text-navy/70">
                Nuestro compromiso es ofrecerte productos genuinos, precios justos y asesoría de
                personal capacitado en cada visita. Esta página es una demostración: todos los
                productos, precios y pedidos son simulados.
              </p>
              <button
                onClick={() => onNavigate('sucursales')}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-navy px-6 py-3 font-semibold text-white transition hover:bg-electric"
              >
                Conoce nuestras sucursales <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              {[
                { n: '6', label: 'puntos de entrega' },
                { n: '+2,500', label: 'productos en catálogo' },
                { n: '15 años', label: 'de servicio' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl bg-mist p-5">
                  <p className="font-display text-2xl font-extrabold text-electric">{stat.n}</p>
                  <p className="mt-1 text-xs text-navy/60">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
