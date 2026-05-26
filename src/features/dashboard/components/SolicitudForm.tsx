// Formulario multipart de la feature dashboard (campos + adjuntos + progreso).
import { useState, type FormEvent } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { Input, Card, Button } from '@/components/ui';
import { FileUpload } from './FileUpload';
import { uploadMultipartWithProgress } from '@/lib/uploadMultipart';

const ENDPOINT = '/api/solicitudes'; // cambia por tu API real

export function SolicitudForm() {
  const [files, setFiles] = useState<File[]>([]);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus('sending'); setProgress(0); setErrorMsg('');
    try {
      await uploadMultipartWithProgress(ENDPOINT, {
        fields: {
          nombre: String(data.get('nombre') ?? ''),
          email: String(data.get('email') ?? ''),
          monto: String(data.get('monto') ?? ''),
        },
        files: { documentos: files },
      }, setProgress);
      setStatus('done'); form.reset(); setFiles([]);
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Error desconocido');
    }
  }

  return (
    <Card className="max-w-xl">
      <h2 className="text-lg font-semibold text-primary-800 mb-1">Solicitud de crédito</h2>
      <p className="text-sm text-ink-soft mb-5">Completa tus datos y adjunta la documentación requerida.</p>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input name="nombre" label="Nombre completo" placeholder="Juan Pérez" required />
        <Input name="email" type="email" label="Correo electrónico" placeholder="juan@correo.com" required />
        <Input name="monto" type="number" label="Monto solicitado (Bs)" placeholder="10000" min={0} required />
        <FileUpload name="documentos" label="Documentos de respaldo" onChange={setFiles} maxSizeMB={10} />
        {status === 'sending' && (
          <div className="w-full">
            <div className="h-2 w-full rounded-pill bg-primary-100 overflow-hidden">
              <div className="h-full bg-brand-warm transition-all" style={{ width: `${progress}%` }} />
            </div>
            <p className="mt-1 text-xs text-ink-soft">{progress}% enviado…</p>
          </div>
        )}
        {status === 'error' && <p className="text-sm text-accent">{errorMsg}</p>}
        {status === 'done' ? (
          <div className="flex items-center gap-2 text-green-700 text-sm font-medium">
            <CheckCircle2 size={18} /> Solicitud enviada correctamente.
          </div>
        ) : (
          <Button type="submit" variant="primary" isLoading={status === 'sending'} rightIcon={<Send size={18} />}>
            Enviar solicitud
          </Button>
        )}
      </form>
    </Card>
  );
}
