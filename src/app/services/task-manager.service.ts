import { Service } from '@angular/core';
import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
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

    constructor(
    @Inject(PLATFORM_ID) private platformId: object
) {
    this.cargarTareas();
}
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


public agregarTarea(
    titulo: string,
    prioridad: Tarea['prioridad']
): void {

    if (titulo.trim() === '') {
        return;
    }

    let id = Date.now();

    while (this.tareas.some(tarea => tarea.id === id)) {
        id++;
    }

    const nuevaTarea: Tarea = {
        id: id,
        titulo: titulo.trim(),
        prioridad: prioridad,
        completada: false
    };

    this.tareas.push(nuevaTarea);
}

public cambiarEstado(id: number): void {

    this.tareas = this.tareas.map(tarea => {

        if (tarea.id === id) {
            return {
                ...tarea,
                completada: !tarea.completada
            };
        }

        return tarea;
    });
}

public cambiarFiltro(filtro: TipoFiltro): void {

    this.filtroActual = filtro;
}

private guardarTareas(): void {

    if (isPlatformBrowser(this.platformId)) {

        localStorage.setItem(
            'tareas',
            JSON.stringify(this.tareas)
        );
    }
}
private sonTareas(datos: unknown): datos is Tarea[] {

    return Array.isArray(datos) && datos.every((dato: unknown) => {

        if (typeof dato !== 'object' || dato === null) {
            return false;
        }

        const tarea = dato as Record<string, unknown>;

        return typeof tarea['id'] === 'number'
            && typeof tarea['titulo'] === 'string'
            && (
                tarea['prioridad'] === 'Alta' ||
                tarea['prioridad'] === 'Media' ||
                tarea['prioridad'] === 'Baja'
            )
            && typeof tarea['completada'] === 'boolean';
    });
}

private cargarTareas(): void {

    if (isPlatformBrowser(this.platformId)) {

        try {

            const guardadas = localStorage.getItem('tareas');

            if (guardadas !== null) {

                const datos: unknown = JSON.parse(guardadas);

                if (this.sonTareas(datos)) {
                    this.tareas = datos;
                }
            }

        } catch {
            console.error('Error al recuperar las tareas');
        }
    }
}
}

