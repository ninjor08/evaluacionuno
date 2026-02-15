import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';

import { TareasService } from '../../../services/tareas.service';
import { Tarea } from '../../../models/tarea';

@Component({
  selector: 'app-detalle-tarea',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './detalle-tarea.html',
  styleUrl: './detalle-tarea.css',
})
export class DetalleTarea implements OnInit {
  tarea: Tarea | null = null;
  cargando = true;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly tareasService: TareasService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.cargando = false;
      return;
    }

    this.tareasService.getTareaById(id).subscribe({
      next: (data) => {
        this.tarea = data;
        this.cargando = false;
      },
      error: () => {
        this.tarea = null;
        this.cargando = false;
      },
    });
  }
}
