// Tabla de clientes (especifica del dashboard) usando la DataTable generica.
import { type ColumnDef } from '@tanstack/react-table';
import { DataTable } from '@/components/ui/DataTable';
import { Badge } from '@/components/ui';
import type { Cliente } from '@/types';

const clientes: Cliente[] = [
  { id: '1', nombre: 'Ana Quispe', producto: 'Crédito', monto: 15000, estado: 'Activo' },
  { id: '2', nombre: 'Luis Mamani', producto: 'Ahorro', monto: 8200, estado: 'Pendiente' },
  { id: '3', nombre: 'Rosa Flores', producto: 'Seguro', monto: 3400, estado: 'Activo' },
  { id: '4', nombre: 'Carlos Vargas', producto: 'Crédito', monto: 22000, estado: 'Cerrado' },
  { id: '5', nombre: 'Marta Choque', producto: 'Ahorro', monto: 5600, estado: 'Activo' },
];

const tone = { Activo: 'success', Pendiente: 'secondary', Cerrado: 'neutral' } as const;

const columns: ColumnDef<Cliente, unknown>[] = [
  { accessorKey: 'nombre', header: 'Cliente' },
  { accessorKey: 'producto', header: 'Producto' },
  { accessorKey: 'monto', header: 'Monto (Bs)', cell: (i) => (i.getValue() as number).toLocaleString('es-BO') },
  { accessorKey: 'estado', header: 'Estado',
    cell: (i) => { const v = i.getValue() as Cliente['estado']; return <Badge tone={tone[v]}>{v}</Badge>; } },
];

export function ClientesTable() {
  return <DataTable columns={columns} data={clientes} searchable pageSize={5} />;
}
