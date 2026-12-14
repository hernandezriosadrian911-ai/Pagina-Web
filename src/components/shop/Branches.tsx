import { Clock, Mail, MapPin, Phone, Warehouse } from 'lucide-react';

const branches = [
  {
    name: 'Almacén Central BioSalud',
    address: 'Av. Industria del Medicamento 1200, Parque Industrial Norte, CDMX',
    hours: 'Lunes a sábado, 7:00 – 20:00',
    isWarehouse: true,
  },
  {
    name: 'Sucursal Centro',
    address: 'Av. Juárez 45, Col. Centro, CDMX',
    hours: 'Todos los días, 8:00 – 22:00',
    isWarehouse: false,
  },
  {
    name: 'Sucursal Del Valle',
    address: 'Insurgentes Sur 1180, Col. Del Valle, CDMX',
    hours: 'Todos los días, 8:00 – 21:00',
    isWarehouse: false,
  },
  {
    name: 'Sucursal Polanco',
    address: 'Av. Presidente Masaryk 210, Col. Polanco, CDMX',
    hours: 'Todos los días, 9:00 – 21:00',
    isWarehouse: false,
  },
  {
    name: 'Sucursal Roma Norte',
    address: 'Av. Álvaro Obregón 88, Col. Roma Norte, CDMX',
    hours: 'Todos los días, 8:00 – 22:00',
    isWarehouse: false,
  },
  {
    name: 'Sucursal Satélite',
    address: 'Circuito Médicos 24, Cd. Satélite, Edo. de México',
    hours: 'Todos los días, 8:00 – 20:00',
    isWarehouse: false,
  },
];

export default function Branches() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="max-w-2xl">
        <h1 className="font-display text-3xl font-extrabold text-navy">Sucursales</h1>
        <p className="mt-3 leading-relaxed text-navy/60">
          Datos de demostración: un almacén central y cinco sucursales urbanas listas para
          atenderte. Ninguna dirección o teléfono es real.
        </p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {branches.map((b) => (
          <div
            key={b.name}
            className={`rounded-2xl p-6 shadow-sm ring-1 transition hover:-translate-y-1 hover:shadow-lg ${
              b.isWarehouse ? 'bg-navy text-white ring-navy' : 'bg-white ring-navy/5'
            }`}
          >
            <div
              className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                b.isWarehouse ? 'bg-cyanx/20' : 'bg-electric/10'
              }`}
            >
              {b.isWarehouse ? (
                <Warehouse className="h-5 w-5 text-cyanx" />
              ) : (
                <MapPin className="h-5 w-5 text-electric" />
              )}
            </div>
            <h2 className="mt-4 font-display font-bold">{b.name}</h2>
            <p className={`mt-2 text-sm leading-relaxed ${b.isWarehouse ? 'text-white/70' : 'text-navy/60'}`}>
              {b.address}
            </p>
            <p
              className={`mt-3 flex items-center gap-2 text-sm font-medium ${
                b.isWarehouse ? 'text-cyanx' : 'text-electric'
              }`}
            >
              <Clock className="h-4 w-4" /> {b.hours}
            </p>
          </div>
        ))}
      </div>

      {/* Contacto */}
      <section className="mt-14 grid gap-5 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-navy/5 md:grid-cols-3 sm:p-10">
        {[
          { icon: Phone, label: 'Teléfono de atención', value: '55 8000 1234' },
          { icon: Mail, label: 'Correo de contacto', value: 'hola@biosaludintegral.mx' },
          { icon: MapPin, label: 'Oficinas centrales', value: 'Av. de la Salud 100, CDMX' },
        ].map((c) => (
          <div key={c.label} className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-electric/10">
              <c.icon className="h-5 w-5 text-electric" />
            </div>
            <div>
              <p className="text-sm font-semibold text-navy">{c.label}</p>
              <p className="mt-0.5 text-sm text-navy/60">{c.value}</p>
            </div>
          </div>
        ))}
      </section>
      <p className="mt-4 text-center text-xs text-navy/40">
        Información de contacto de ejemplo. Esta tienda es una demostración y no brinda atención
        farmacéutica real.
      </p>
    </div>
  );
}
