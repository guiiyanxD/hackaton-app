import {
  ResponsiveContainer, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { Card } from '@/components/ui';

export const CHART_COLORS = {
  primary: '#7F0FFF', secondary: '#FF9F32', accent: '#C12B5A', light: '#A370FF',
};

interface SeriesPoint { name: string; [key: string]: string | number; }

export function BrandBarChart({ data, dataKey = 'valor', xKey = 'name' }: {
  data: SeriesPoint[]; dataKey?: string; xKey?: string;
}) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E1E1E6" vertical={false} />
          <XAxis dataKey={xKey} tick={{ fill: '#52595D', fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#52595D', fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #E1E1E6', fontSize: 13 }} cursor={{ fill: '#ECE4FF' }} />
          <Bar dataKey={dataKey} fill={CHART_COLORS.primary} radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function BrandLineChart({ data, dataKey = 'valor', xKey = 'name' }: {
  data: SeriesPoint[]; dataKey?: string; xKey?: string;
}) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E1E1E6" vertical={false} />
          <XAxis dataKey={xKey} tick={{ fill: '#52595D', fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#52595D', fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #E1E1E6', fontSize: 13 }} />
          <Legend wrapperStyle={{ fontSize: 13 }} />
          <Line type="monotone" dataKey={dataKey} stroke={CHART_COLORS.secondary} strokeWidth={3}
            dot={{ r: 4, fill: CHART_COLORS.secondary }} activeDot={{ r: 6 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function BrandProgress({ value, label }: { value: number; label?: string }) {
  return (
    <Card className="flex flex-col items-center gap-3 w-48">
      <div className="w-28 h-28">
        <CircularProgressbar value={value} text={`${value}%`}
          styles={buildStyles({ pathColor: CHART_COLORS.primary, textColor: '#2C3131', trailColor: '#ECE4FF', textSize: '20px' })} />
      </div>
      {label && <p className="text-sm font-medium text-ink-soft text-center">{label}</p>}
    </Card>
  );
}
