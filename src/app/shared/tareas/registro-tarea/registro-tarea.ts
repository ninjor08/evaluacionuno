import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

import { TareasService } from '../../../services/tareas.service';
import { Tarea } from '../../../models/tarea';

@Component({
  selector: 'app-registro-tarea',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './registro-tarea.html',
  styleUrl: './registro-tarea.css',
})
export class RegistroTarea implements OnInit {
  id: string | null = null;
  editando = false;

  tarea: Omit<Tarea, 'id'> = {
    titulo: '',
    descripcion: '',
    responsable: '',
    estado: 'Pendiente',
  };

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly tareasService: TareasService
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    this.editando = !!this.id;

    if (this.editando && this.id) {
      this.tareasService.getTareaById(this.id).subscribe((data) => {
        if (data) {
          const { id, ...rest } = data;
          this.tarea = rest;
        }
      });
    }
  }

  guardar(): void {
    if (!this.tarea.titulo.trim() || !this.tarea.responsable.trim()) {
      alert('Completa al menos: Título y Responsable.');
      return;
    }

    if (this.editando && this.id) {
      this.tareasService.putTarea(this.id, this.tarea).subscribe({
        next: () => this.router.navigate(['/tareas']),
        error: () => alert('No se pudo actualizar la tarea.'),
      });
      return;
    }

    this.tareasService.postTarea(this.tarea).subscribe({
      next: () => this.router.navigate(['/tareas']),
      error: () => alert('No se pudo registrar la tarea.'),
    });
  }
}
