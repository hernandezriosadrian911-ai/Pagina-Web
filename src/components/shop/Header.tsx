import { useState } from 'react';
import { HeartPulse, Menu, Search, ShoppingCart, X } from 'lucide-react';
import type { CategoryId } from '@/types';
import { useCart } from '@/context/CartContext';

interface HeaderProps {
  onNavigate: (target: string) => void;
  onOpenCart: () => void;
  onSearch: (query: string) => void;
  activeSection: string;
}

const navItems: { label: string; target: string }[] = [
  { label: 'Inicio', target: 'home' },
  { label: 'Medicamentos', target: 'patente' },
  { label: 'Genéricos', target: 'genericos' },
  { label: 'Material de curación', target: 'curacion' },
  { label: 'Cuidado personal', target: 'cuidado' },
  { label: 'Sucursales', target: 'branches' },
];

export default function Header({ onNavigate, onOpenCart, onSearch, activeSection }: HeaderProps) {
  const { count } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [term, setTerm] = useState('');

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(term);
    setMenuOpen(false);
  };

  const navigate = (target: string) => {
    onNavigate(target);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-navy/95 text-white shadow-lg shadow-navy/20 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
        {/* Logo */}
        <button onClick={() => navigate('home')} className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-electric to-cyanx shadow-md shadow-electric/30">
            <HeartPulse className="h-5 w-5 text-white" />
          </span>
          <span className="hidden font-display text-lg font-bold tracking-tight sm:block">
            BioSalud <span className="text-cyanx">Integral</span>
          </span>
        </button>

        {/* Buscador */}
        <form onSubmit={submitSearch} className="relative hidden flex-1 md:block">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/40" />
          <input
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Busca medicamentos, curitas, vitaminas..."
            className="w-full rounded-full bg-white py-2.5 pl-11 pr-4 text-sm text-navy outline-none ring-1 ring-white/10 transition focus:ring-2 focus:ring-cyanx"
          />
        </form>

        {/* Navegación desktop */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <button
              key={item.target}
              onClick={() => navigate(item.target)}
              className={`rounded-full px-3 py-2 text-sm font-medium transition ${
                activeSection === item.target
                  ? 'bg-white/15 text-cyanx'
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Carrito */}
        <button
          onClick={onOpenCart}
          className="relative shrink-0 rounded-full bg-electric p-2.5 shadow-md shadow-electric/30 transition hover:bg-cyanx hover:text-navy"
          aria-label="Abrir carrito"
        >
          <ShoppingCart className="h-5 w-5" />
          {count > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-cyanx px-1 text-xs font-bold text-navy ring-2 ring-navy">
              {count}
            </span>
          )}
        </button>

        {/* Menú móvil */}
        <button
          onClick={() => setMenuOpen((o) => !o)}
          className="shrink-0 rounded-full p-2.5 text-white/80 transition hover:bg-white/10 lg:hidden"
          aria-label="Abrir menú"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Panel móvil */}
      {menuOpen && (
        <div className="animate-fade-up border-t border-white/10 bg-navy px-4 pb-5 pt-3 lg:hidden">
          <form onSubmit={submitSearch} className="relative mb-3 md:hidden">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/40" />
            <input
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="Buscar productos..."
              className="w-full rounded-full bg-white py-2.5 pl-11 pr-4 text-sm text-navy outline-none focus:ring-2 focus:ring-cyanx"
            />
          </form>
          <nav className="grid gap-1">
            {navItems.map((item) => (
              <button
                key={item.target}
                onClick={() => navigate(item.target)}
                className={`rounded-xl px-4 py-2.5 text-left text-sm font-medium transition ${
                  activeSection === item.target
                    ? 'bg-white/15 text-cyanx'
                    : 'text-white/80 hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
