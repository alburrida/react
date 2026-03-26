export interface Estudiante {
  readonly id: string;
  nombre: string;
  email: string;
  curso: number;
  activo: boolean;
  fechaAlta: Date;
}

export interface ColumnaTabla<T> {
  key: keyof T;
  header: string;
  render?: (value: T[keyof T], row: T) => React.ReactNode;
}