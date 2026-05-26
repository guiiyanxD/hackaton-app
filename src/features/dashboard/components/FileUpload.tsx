// Selector de archivos con drag & drop, validacion de tipo y tamano.
import { useRef, useState, type DragEvent } from 'react';
import { UploadCloud, File as FileIcon, FileText, Image as ImageIcon, X } from 'lucide-react';
import { cn } from '@/lib/cn';

export const DEFAULT_ACCEPT = [
  'application/pdf', 'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/jpeg', 'image/png', 'image/webp', 'image/gif',
].join(',');

const MB = 1024 * 1024;

export interface FileUploadProps {
  name: string;
  label?: string;
  accept?: string;
  multiple?: boolean;
  maxSizeMB?: number;
  onChange?: (files: File[]) => void;
}

function iconFor(type: string) {
  if (type.startsWith('image/')) return <ImageIcon size={18} className="text-primary-500" />;
  if (type === 'application/pdf') return <FileText size={18} className="text-accent" />;
  return <FileIcon size={18} className="text-ink-soft" />;
}
function humanSize(b: number) { return b < MB ? `${(b / 1024).toFixed(0)} KB` : `${(b / MB).toFixed(1)} MB`; }

export function FileUpload({ name, label = 'Adjuntar archivos', accept = DEFAULT_ACCEPT, multiple = true, maxSizeMB = 10, onChange }: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const acceptList = accept.split(',').map((s) => s.trim());

  function validate(list: FileList | File[]): File[] {
    const valid: File[] = [];
    for (const f of Array.from(list)) {
      if (acceptList.length && !acceptList.includes(f.type)) { setError(`Tipo no permitido: ${f.name}`); continue; }
      if (f.size > maxSizeMB * MB) { setError(`"${f.name}" supera ${maxSizeMB} MB`); continue; }
      valid.push(f);
    }
    return valid;
  }
  function commit(next: File[]) { setFiles(next); onChange?.(next); }
  function handleSelect(list: FileList | null) {
    if (!list) return;
    setError(null);
    const valid = validate(list);
    commit(multiple ? [...files, ...valid] : valid.slice(0, 1));
  }
  function handleDrop(e: DragEvent<HTMLDivElement>) { e.preventDefault(); setDragging(false); handleSelect(e.dataTransfer.files); }

  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-medium text-ink">{label}</span>
      <div onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)} onDrop={handleDrop}
        role="button" tabIndex={0}
        className={cn('flex flex-col items-center justify-center gap-2 rounded-card border-2 border-dashed px-6 py-8 cursor-pointer transition-colors',
          dragging ? 'border-primary-500 bg-primary-50' : 'border-ink-line hover:border-primary-300 hover:bg-primary-50/40')}>
        <UploadCloud size={28} className="text-primary-500" />
        <p className="text-sm text-ink-soft text-center">Arrastra y suelta o <span className="text-primary-600 font-medium">haz clic para elegir</span></p>
        <p className="text-xs text-ink-muted">PDF, DOC, DOCX o imágenes · máx {maxSizeMB} MB</p>
        <input ref={inputRef} type="file" name={name} accept={accept} multiple={multiple} className="hidden"
          onChange={(e) => handleSelect(e.target.files)} />
      </div>
      {error && <p className="text-xs text-accent">{error}</p>}
      {files.length > 0 && (
        <ul className="flex flex-col gap-2 mt-1">
          {files.map((f, i) => (
            <li key={`${f.name}-${i}`} className="flex items-center gap-3 rounded-card-sm border border-ink-line bg-white px-3 py-2">
              {iconFor(f.type)}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-ink">{f.name}</p>
                <p className="text-xs text-ink-muted">{humanSize(f.size)}</p>
              </div>
              <button type="button" onClick={() => commit(files.filter((_, idx) => idx !== i))}
                className="text-ink-muted hover:text-accent focus-brand rounded p-1" aria-label={`Quitar ${f.name}`}>
                <X size={16} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
