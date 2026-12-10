
import {Component,Input,Output,EventEmitter} from '@angular/core';

import { Tarea } from '../../interfaces/tarea.interfaces';

@Component({
    selector: 'app-task-item',
    standalone: true,
    templateUrl: './task-item.component.html'
})
export class TaskItemComponent {

    @Input({ required: true }) tarea!: Tarea;

    @Output() estadoCambiado =
        new EventEmitter<number>();

    public cambiarEstado(): void {

        this.estadoCambiado.emit(this.tarea.id);
    }
}
