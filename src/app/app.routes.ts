import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Productos } from './features/productos/productos';
import { Acerca } from './features/acerca/acerca';
import { Pagina404 } from './shared/pagina-404/pagina-404';
import { ListaTareas } from './shared/tareas/lista-tareas/lista-tareas';
import { RegistroTarea } from './shared/tareas/registro-tarea/registro-tarea';
import { DetalleTarea } from './shared/tareas/detalle-tarea/detalle-tarea';

export const routes: Routes = [
    //RUTA INICIAL
    {path:'', component:Home},

    //RUTAS DE NAVEGACIÓN
    {path:'productos', component:Productos},
    {path:'acerca', component:Acerca},
    {path:'nosotros', component:Acerca},

    //CRUD (Firebase)
    {path:'tareas', component:ListaTareas},
    {path:'agregar-tarea', component:RegistroTarea},
    {path:'editar-tarea/:id', component:RegistroTarea},
    {path:'tareas/:id', component:DetalleTarea},



    //FINAL
    //RUTA PARA CUANDO EL USUARIO ESCRIBE MAL UNA DIRECCION O URL (RUTA)
    {path:'**', component:Pagina404}

];
