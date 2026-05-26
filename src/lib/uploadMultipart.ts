/* uploadMultipart — utilidades para envio multipart/form-data.
   IMPORTANTE: con FormData NO se fija manualmente 'Content-Type';
   el navegador agrega el boundary automaticamente. */

export interface MultipartPayload {
  fields: Record<string, string | number | boolean>;
  files: Record<string, File | File[]>;
}

export function buildFormData({ fields, files }: MultipartPayload): FormData {
  const fd = new FormData();
  for (const [key, value] of Object.entries(fields)) fd.append(key, String(value));
  for (const [key, value] of Object.entries(files)) {
    const list = Array.isArray(value) ? value : [value];
    list.forEach((file) => fd.append(key, file, file.name));
  }
  return fd;
}

export async function uploadMultipart<T = unknown>(
  url: string, payload: MultipartPayload, init?: RequestInit
): Promise<T> {
  const res = await fetch(url, { method: 'POST', body: buildFormData(payload), ...init });
  if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`);
  return res.json() as Promise<T>;
}

export function uploadMultipartWithProgress<T = unknown>(
  url: string, payload: MultipartPayload, onProgress?: (percent: number) => void
): Promise<T> {
  const body = buildFormData(payload);
  return new Promise<T>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', url);
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable && onProgress) onProgress(Math.round((e.loaded / e.total) * 100));
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try { resolve(JSON.parse(xhr.responseText) as T); }
        catch { resolve(xhr.responseText as unknown as T); }
      } else reject(new Error(`Error ${xhr.status}: ${xhr.statusText}`));
    };
    xhr.onerror = () => reject(new Error('Fallo de red durante la subida'));
    xhr.send(body);
  });
}
