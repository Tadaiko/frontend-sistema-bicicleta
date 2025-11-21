// src/app/servicios/establecimiento.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EstablecimientoService {
  private apiUrl = 'https://backend-registroformulario.onrender.com/api-backend-prueba';

  constructor(private http: HttpClient) { }

  crearEstablecimiento(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/establecimiento/crear`, data);
  }

  listarEstablecimientos(): Observable<any> {
    return this.http.get(`${this.apiUrl}/establecimiento/listar`);
  }

  obtenerEstablecimientoPorId(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/establecimiento/${id}`);
  }

  actualizarEstablecimiento(id: string, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/establecimiento/actualizar/${id}`, data);
  }

  eliminarEstablecimiento(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/establecimiento/${id}`);
  }
  
  listarBicicletasPorEstacionamiento(idEstablecimiento: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/bicicleta/establecimiento/${idEstablecimiento}`);
  }
}