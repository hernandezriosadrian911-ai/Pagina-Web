import { HeartPulse, Mail, MapPin, Phone } from 'lucide-react';
import type { CategoryId } from '@/types';

interface FooterProps {
  onNavigate: (target: string) => void;
}

const navLinks = [
  { label: 'Inicio', target: 'home' },
  { label: 'Catálogo', target: 'catalog' },
  { label: 'Sucursales', target: 'branches' },
];

const categoryLinks: { label: string; id: CategoryId }[] = [
  { label: 'Medicamentos de patente', id: 'patente' },
  { label: 'Medicamentos genéricos', id: 'genericos' },
  { label: 'Material de curación', id: 'curacion' },
  { label: 'Cuidado personal', id: 'cuidado' },
];

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-ink text-white/70">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-electric to-cyanx">
                <HeartPulse className="h-5 w-5 text-white" />
              </span>
              <span className="font-display text-lg font-bold text-white">BioSalud Integral</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed">
              Empresa mexicana de demostración dedicada a la venta y distribución de medicamentos,
              material de curación y productos de cuidado personal.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Navegación
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.target}>
                  <button onClick={() => onNavigate(l.target)} className="transition hover:text-cyanx">
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Categorías
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {categoryLinks.map((c) => (
                <li key={c.id}>
                  <button onClick={() => onNavigate(c.id)} className="transition hover:text-cyanx">
                    {c.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Contacto
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-cyanx" /> 55 8000 1234
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-cyanx" /> hola@biosaludintegral.mx
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyanx" /> Av. de la Salud 100,
                Ciudad de México
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} BioSalud Integral. Todos los productos son de demostración.</p>
          <button
            onClick={() => onNavigate('privacidad')}
            className="underline underline-offset-4 transition hover:text-cyanx"
          >
            Aviso de privacidad de demostración
          </button>
        </div>
      </div>
    </footer>
  );
}
