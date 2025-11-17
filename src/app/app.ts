import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Tarea } from './tarea/tarea';
import { infoTarea } from './infoTarea';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Tarea,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('listaTareas');

  tareas: infoTarea[] = [
    new infoTarea('Tarea 1', 'Descripción de la tarea 1'),
    new infoTarea('Tarea 2', 'Descripción de la tarea 2'),
    new infoTarea('Tarea 3', 'Descripción de la tarea 3'),
    new infoTarea('Tarea 4', 'Descripción de la tarea 4'),
    new infoTarea('Tarea 5', 'Descripción de la tarea 5')
  ];

  tareaSeleccionada: infoTarea = new infoTarea('', '');

  mostrarTareaSeleccionada(tarea: { titulo: string; descripcion: string }) {
    this.tareaSeleccionada.setTitulo(tarea.titulo);
    this.tareaSeleccionada.setDescripcion(tarea.descripcion);
  }
}
