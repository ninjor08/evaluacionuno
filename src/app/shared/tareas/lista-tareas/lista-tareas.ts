import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { TareasService } from '../../../services/tareas.service';
import { Tarea } from '../../../models/tarea';

@Component({
  selector: 'app-lista-tareas',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './lista-tareas.html',
  styleUrls: ['./lista-tareas.css'],
})
export class ListaTareas implements OnInit {
  tareas: Tarea[] = [];
  cargando = true;
  error = '';

  constructor(private readonly tareasService: TareasService) {}

  ngOnInit(): void {
    this.cargarTareas();
  }

  cargarTareas(): void {
    this.cargando = true;
    this.error = '';

    this.tareasService.getTareas().subscribe({
      next: (tareas) => {
        this.tareas = tareas ?? [];
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error cargando tareas:', err);
        this.error =
          'No se pudieron cargar las tareas. Verifica tu conexión o la URL/reglas de Firebase.';
        this.cargando = false;
      },
    });
  }

  eliminar(id?: string): void {
    if (!id) return;
    if (!confirm('¿Desea eliminar la tarea?')) return;

    this.tareasService.deleteTarea(id).subscribe({
      next: () => {
        this.tareas = this.tareas.filter((t) => t.id !== id);
      },
      error: (err) => {
        console.error('Error eliminando tarea:', err);
        alert('No se pudo eliminar. Inténtalo nuevamente.');
      },
    });
  }
}
