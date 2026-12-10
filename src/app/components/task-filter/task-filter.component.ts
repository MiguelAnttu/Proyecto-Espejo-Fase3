import { Component } from '@angular/core';
import { EventEmitter, Output } from '@angular/core';
import { TipoFiltro } from '../../interfaces/tarea.interfaces';

@Component({
    selector: 'app-task-filter',
    standalone: true,
    templateUrl: './task-filter.component.html'
})
export class TaskFilterComponent {

    filtros: TipoFiltro[] = [
        'Todas',
        'Pendientes',
        'Completadas'
    ];

    filtroSeleccionado: TipoFiltro = 'Todas';

    @Output() filtroCambiado =
        new EventEmitter<TipoFiltro>();

    public cambiarFiltro(filtro: TipoFiltro): void {

        this.filtroSeleccionado = filtro;

        this.filtroCambiado.emit(filtro);
    }
}
