// Tipos TypeScript compartidos por varias features.
export interface Cliente {
  id: string;
  nombre: string;
  producto: 'Crédito' | 'Ahorro' | 'Seguro';
  monto: number;
  estado: 'Activo' | 'Pendiente' | 'Cerrado';
}

export interface Credenciales {
  email: string;
  password: string;
}
