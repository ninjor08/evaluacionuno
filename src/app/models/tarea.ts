export interface Tarea {
  id?: string;
  titulo: string;
  descripcion: string;
  responsable: string;
  estado: 'Pendiente' | 'En Progreso' | 'Completada';
}
