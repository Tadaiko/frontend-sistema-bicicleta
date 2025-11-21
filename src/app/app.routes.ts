// src/app/app.routes.ts

import { Routes } from '@angular/router';

import { ListarComponent as EstablecimientoListarComponent } from './componentes/establecimiento/listar/listar';
import { CrearComponent as EstablecimientoCrearComponent } from './componentes/establecimiento/crear/crear';
import { PorEstacionamientoComponent as BicicletaPorEstacionamientoComponent } from './componentes/bicicleta/por-estacionamiento/por-estacionamiento';

export const routes: Routes = [
    { path: 'establecimiento/crear', component: EstablecimientoCrearComponent, title: 'Crear Establecimiento' },
    { path: 'establecimiento/listar', component: EstablecimientoListarComponent, title: 'Listar Establecimientos' },
    { path: 'establecimiento/editar/:id', component: EstablecimientoCrearComponent, title: 'Editar Establecimiento' },
    { path: 'bicicleta/por-estacionamiento', component: BicicletaPorEstacionamientoComponent, title: 'Bicicletas por Estación' },
];