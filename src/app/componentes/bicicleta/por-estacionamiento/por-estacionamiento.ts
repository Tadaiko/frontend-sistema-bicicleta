// src/app/componentes/bicicleta/por-estacionamiento/por-estacionamiento.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EstablecimientoService } from '../../../servicios/establecimiento.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-por-estacionamiento',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './por-estacionamiento.html',
  styleUrls: ['./por-estacionamiento.css']
})
export class PorEstacionamientoComponent implements OnInit {
  busquedaForm!: FormGroup;
  bicicletas: any[] = [];
  mensajeInfo: string = 'Ingrese el Identificador del Establecimiento para buscar.';
  mensajeError: string = '';

  constructor(
    private fb: FormBuilder,
    private establecimientoService: EstablecimientoService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.busquedaForm = this.fb.group({
      identificadorEstablecimiento: ['', [Validators.required, Validators.pattern(/^[0-9]+$/)]]
    });
  }

  buscarBicicletas(): void {
    this.bicicletas = [];
    this.mensajeError = '';
    this.mensajeInfo = '';

    if (this.busquedaForm.invalid) {
      this.mensajeError = 'Debe ingresar un identificador de establecimiento válido (solo números).';
      return;
    }

    const id = this.busquedaForm.value.identificadorEstablecimiento;
    this.mensajeInfo = `Buscando bicicletas para el Establecimiento: ${id}...`;

    this.establecimientoService.listarBicicletasPorEstacionamiento(id).subscribe({
      next: (data) => {
        this.bicicletas = data;
        if (this.bicicletas.length === 0) {
          this.mensajeInfo = `No se encontraron bicicletas para el Establecimiento ${id}.`;
        } else {
          this.mensajeInfo = `Se encontraron ${this.bicicletas.length} bicicletas.`;
        }
      },
      error: (err) => {
        this.mensajeError = 'Error al buscar bicicletas. Verifique el identificador y el servidor.';
        this.mensajeInfo = '';
        console.error('Error:', err);
      }
    });
  }

  volver(): void {
    this.router.navigate(['/']);
  }
}