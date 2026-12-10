
import { Component, OnInit } from '@angular/core';
import { TaskManagerService } from './services/task-manager.service';
import {Tarea,TipoFiltro,Prioridad} from './interfaces/tarea.interfaces';

import { TaskFormComponent } from './components/task-form/task-form.component';
import { TaskFilterComponent } from './components/task-filter/task-filter.component';
import { TaskItemComponent } from './components/task-item/task-item.component';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [
        TaskFormComponent,
        TaskFilterComponent,
        TaskItemComponent
    ],
    templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {

    cargando: boolean = true;

    constructor(
        private taskManager: TaskManagerService
    ) {}

    async ngOnInit(): Promise<void> {

        await new Promise<void>(resolve => {
            setTimeout(resolve, 1500);
        });

        this.cargando = false;
    }

    public getTareas(): Tarea[] {

        return this.taskManager.getTareas();
    }

    public agregarTarea(datos: {
        titulo: string;
        prioridad: Prioridad;
    }): void {

        this.taskManager.agregarTarea(
            datos.titulo,
            datos.prioridad
        );
    }

    public cambiarEstado(id: number): void {

        this.taskManager.cambiarEstado(id);
    }

    public cambiarFiltro(filtro: TipoFiltro): void {

        this.taskManager.cambiarFiltro(filtro);
    }
}
