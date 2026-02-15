import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { environment } from '../../environments/environment';
import { Tarea } from '../models/tarea';

type FirebaseObject<T> = Record<string, T> | null;

@Injectable({
  providedIn: 'root',
})
export class TareasService {
  private readonly baseUrl = environment.firebaseDatabaseUrl;
  private readonly collection = 'tareas';

  constructor(private readonly http: HttpClient) {}

  // GET: lista de tareas
  getTareas(): Observable<Tarea[]> {
    const url = `${this.baseUrl}/${this.collection}.json`;
    return this.http.get<FirebaseObject<Omit<Tarea, 'id'>>>(url).pipe(
      map((data) => {
        if (!data) return [];
        return Object.entries(data).map(([id, tarea]) => ({ id, ...tarea }));
      })
    );
  }

  // GET: tarea por id
  getTareaById(id: string): Observable<Tarea | null> {
    const url = `${this.baseUrl}/${this.collection}/${id}.json`;
    return this.http.get<Omit<Tarea, 'id'> | null>(url).pipe(
      map((tarea) => (tarea ? ({ id, ...tarea } as Tarea) : null))
    );
  }

  // POST: crear
  postTarea(tarea: Omit<Tarea, 'id'>): Observable<{ name: string }> {
    const url = `${this.baseUrl}/${this.collection}.json`;
    return this.http.post<{ name: string }>(url, tarea);
  }

  // PUT: actualizar
  putTarea(id: string, tarea: Omit<Tarea, 'id'>): Observable<Omit<Tarea, 'id'>> {
    const url = `${this.baseUrl}/${this.collection}/${id}.json`;
    return this.http.put<Omit<Tarea, 'id'>>(url, tarea);
  }

  // DELETE: eliminar
  deleteTarea(id: string): Observable<unknown> {
    const url = `${this.baseUrl}/${this.collection}/${id}.json`;
    return this.http.delete(url);
  }
}
