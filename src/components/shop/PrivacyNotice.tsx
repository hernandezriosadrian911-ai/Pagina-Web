import { ShieldAlert, X } from 'lucide-react';

export default function PrivacyNotice({ onClose }: { onClose: () => void }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-navy/5 sm:p-10">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-electric/10">
              <ShieldAlert className="h-5 w-5 text-electric" />
            </span>
            <h1 className="font-display text-2xl font-bold text-navy">Aviso de privacidad</h1>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-navy/40 transition hover:bg-mist hover:text-navy"
            aria-label="Cerrar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-4 text-sm leading-relaxed text-navy/70">
          <div className="rounded-2xl bg-cyanx/10 p-4 font-semibold text-navy ring-1 ring-cyanx/30">
            Este sitio es una demostración. BioSalud Integral es una empresa ficticia y todos los
            datos, productos, precios y sucursales son inventados.
          </div>
          <p>
            Cualquier información que captures en esta página (nombre, correo, teléfono o
            dirección) se usa únicamente para simular el proceso de compra dentro de tu navegador.
            No se guarda en servidores, no se comparte con terceros y no se utiliza para ningún
            fin comercial.
          </p>
          <p>
            No se solicitan ni se aceptan pagos reales, tarjetas bancarias ni ninguna otra
            información financiera. Todos los pedidos generados son simulaciones sin valor
            comercial.
          </p>
          <p>
            Los medicamentos que requieren receta médica están claramente identificados y no pueden
            comprarse en línea en esta demostración. En un entorno real, solo se entregan
            presentando receta vigente, conforme a la normativa sanitaria aplicable.
          </p>
          <p className="text-navy/50">
            Si tienes dudas sobre este aviso de demostración, puedes escribir al correo de ejemplo
            hola@biosaludintegral.mx.
          </p>
        </div>
      </div>
    </div>
  );
}
