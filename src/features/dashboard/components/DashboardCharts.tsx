// Graficos del dashboard con datos de ejemplo.
import { Card } from '@/components/ui';
import { BrandBarChart, BrandLineChart, BrandProgress } from '@/components/charts/Charts';

const data = [
  { name: 'Ene', valor: 40 }, { name: 'Feb', valor: 55 }, { name: 'Mar', valor: 48 },
  { name: 'Abr', valor: 70 }, { name: 'May', valor: 65 }, { name: 'Jun', valor: 82 },
];

export function DashboardCharts() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="lg:col-span-1"><h3 className="mb-3 text-sm font-medium text-ink-soft">Colocaciones</h3><BrandBarChart data={data} /></Card>
      <Card className="lg:col-span-1"><h3 className="mb-3 text-sm font-medium text-ink-soft">Tendencia</h3><BrandLineChart data={data} /></Card>
      <div className="flex items-center justify-center"><BrandProgress value={72} label="Meta de cartera" /></div>
    </div>
  );
}
