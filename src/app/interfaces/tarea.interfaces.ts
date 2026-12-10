export interface Tarea {
    id: number;
    titulo: string;
    prioridad: 'Alta' | 'Media' | 'Baja';
    completada: boolean;
}

export type TipoFiltro =
    'Todas' | 'Pendientes' | 'Completadas';

export type Prioridad = Tarea['prioridad'];
