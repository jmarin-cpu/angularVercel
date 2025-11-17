import { Component,Input, Output,EventEmitter } from '@angular/core';

@Component({
  selector: 'app-tarea',
  imports: [],
  templateUrl: './tarea.html',
  styleUrl: './tarea.css',
})
export class Tarea {

  // Recibe la información del padre
  @Input() titulo = '';
  @Input() descripcion = '';  

  // Emite un evento al padre cuando se selecciona
  @Output() tareaSeleccionada = new EventEmitter<{ titulo: string, descripcion: string }>();

  verDetalle() {
    this.tareaSeleccionada.emit({
      titulo: this.titulo,
      descripcion: this.descripcion
    });
  }

}
