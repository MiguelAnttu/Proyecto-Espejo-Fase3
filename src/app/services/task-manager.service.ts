import { Service } from '@angular/core';  
import { Injectable } from '@angular/core';
import { Tarea, TipoFiltro } from '../interfaces/tarea.interfaces';

@Injectable({
    providedIn: 'root'
})
export class TaskManagerService {

    private tareas: Tarea[] = [
        {
            id: 1,
            titulo: 'Aprender la sintaxis de ES6',
            prioridad: 'Alta',
            completada: true
        },
        {
            id: 2,
            titulo: 'Dominar la asincronía y Fetch',
            prioridad: 'Media',
            completada: false
        },
        {
            id: 3,
            titulo: 'Migrar el proyecto a Angular',
            prioridad: 'Baja',
            completada: false
        }
    ];

    private filtroActual: TipoFiltro = 'Todas';

    constructor() {}

    public getTareas(): Tarea[] {

        return this.tareas.filter(tarea => {

            if (this.filtroActual === 'Pendientes') {
                return !tarea.completada;
            }

            if (this.filtroActual === 'Completadas') {
                return tarea.completada;
            }

            return true;
        }).map(tarea => ({ ...tarea }));
    }
}
