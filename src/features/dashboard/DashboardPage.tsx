// Pagina principal del dashboard. Integra metricas, graficos, tabla y formulario.
import { Navbar } from '@/components/layout/Navbar';
import { StatsCards } from './components/StatsCards';
import { DashboardCharts } from './components/DashboardCharts';
import { ClientesTable } from './components/ClientesTable';
import { SolicitudForm } from './components/SolicitudForm';

export function DashboardPage() {
  return (
    <div className="min-h-screen bg-brand-home">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-10">
        <header>
          <h1 className="text-2xl font-semibold text-primary-800">Panel</h1>
          <p className="text-ink-soft">Resumen general de tu actividad.</p>
        </header>

        <StatsCards />
        <DashboardCharts />

        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold text-ink">Clientes</h2>
          <ClientesTable />
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold text-ink">Nueva solicitud</h2>
          <SolicitudForm />
        </section>
      </main>
    </div>
  );
}
