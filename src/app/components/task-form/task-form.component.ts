
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Prioridad } from '../../interfaces/tarea.interfaces';

@Component({
    selector: 'app-task-form',
    standalone: true,
    imports: [FormsModule],
    templateUrl: './task-form.component.html'
})
export class TaskFormComponent {

    titulo: string = '';
    prioridad: Prioridad = 'Alta';

    @Output() tareaCreada = new EventEmitter<{
        titulo: string;
        prioridad: Prioridad;
    }>();

    public agregarTarea(event: Event): void {

        event.preventDefault();

        if (this.titulo.trim() === '') {
            return;
        }

        this.tareaCreada.emit({
            titulo: this.titulo.trim(),
            prioridad: this.prioridad
        });

        this.titulo = '';
        this.prioridad = 'Alta';
    }
}
