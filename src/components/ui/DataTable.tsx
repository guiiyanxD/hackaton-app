import { useState } from 'react';
import {
  useReactTable, getCoreRowModel, getSortedRowModel, getFilteredRowModel,
  getPaginationRowModel, flexRender, type ColumnDef, type SortingState,
} from '@tanstack/react-table';
import { ArrowUpDown, ArrowUp, ArrowDown, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { Input, Button } from '@/components/ui';
import { cn } from '@/lib/cn';

export interface DataTableProps<T> {
  columns: ColumnDef<T, unknown>[];
  data: T[];
  searchable?: boolean;
  pageSize?: number;
}

export function DataTable<T>({ columns, data, searchable = true, pageSize = 8 }: DataTableProps<T>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState('');

  const table = useReactTable({
    data, columns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize } },
  });

  return (
    <div className="flex flex-col gap-3">
      {searchable && (
        <div className="relative max-w-xs">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
          <Input name="search" placeholder="Buscar…" value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)} className="pl-9" />
        </div>
      )}

      <div className="overflow-x-auto rounded-card border border-ink-line">
        <table className="w-full text-sm">
          <thead className="bg-primary-50">
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id}>
                {hg.headers.map((header) => {
                  const sorted = header.column.getIsSorted();
                  const canSort = header.column.getCanSort();
                  return (
                    <th key={header.id} onClick={header.column.getToggleSortingHandler()}
                      className={cn('px-4 py-3 text-left font-semibold text-primary-800 whitespace-nowrap',
                        canSort && 'cursor-pointer select-none hover:text-primary-600')}>
                      <span className="inline-flex items-center gap-1.5">
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        {canSort && (sorted === 'asc' ? <ArrowUp size={14} /> :
                          sorted === 'desc' ? <ArrowDown size={14} /> :
                          <ArrowUpDown size={14} className="text-ink-muted" />)}
                      </span>
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.length === 0 ? (
              <tr><td colSpan={columns.length} className="px-4 py-8 text-center text-ink-muted">Sin resultados.</td></tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="border-t border-ink-line hover:bg-primary-50/40">
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-4 py-3 text-ink">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-xs text-ink-soft">
          Página {table.getState().pagination.pageIndex + 1} de {table.getPageCount() || 1}
        </p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()} leftIcon={<ChevronLeft size={16} />}>Anterior</Button>
          <Button variant="outline" size="sm" onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()} rightIcon={<ChevronRight size={16} />}>Siguiente</Button>
        </div>
      </div>
    </div>
  );
}
