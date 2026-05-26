// Tarjetas de metricas del dashboard.
import { Card } from '@/components/ui';

const stats = [
  { label: 'Cartera activa', value: 'Bs 1.24M', tone: 'primary' as const },
  { label: 'Solicitudes del mes', value: '38', tone: 'secondary' as const },
  { label: 'Clientes nuevos', value: '12', tone: 'primary' as const },
];

export function StatsCards() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {stats.map((s) => (
        <Card key={s.label} className="p-5">
          <p className="text-sm text-ink-soft">{s.label}</p>
          <p className={`mt-1 text-2xl font-semibold ${s.tone === 'primary' ? 'text-primary-700' : 'text-secondary-600'}`}>{s.value}</p>
        </Card>
      ))}
    </div>
  );
}
