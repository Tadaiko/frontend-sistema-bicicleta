// src/app/componentes/establecimiento/crear/crear.component.ts

import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EstablecimientoService } from '../../../servicios/establecimiento.service';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-crear',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './crear.html',
  styleUrls: ['./crear.css']
})
export class CrearComponent implements OnInit {
  establecimientoForm!: FormGroup;
  mensajeExito: string = '';
  mensajeError: string = '';
  esEdicion: boolean = false;
  establecimientoId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private establecimientoService: EstablecimientoService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.establecimientoForm = this.fb.group({
      identificador: ['', [Validators.required, Validators.pattern(/^[0-9]+$/)]],
      nombre: ['', Validators.required],
      direccion: ['', Validators.required],
      capacidad: ['', [Validators.required, Validators.min(1)]]
    });

    this.establecimientoId = this.route.snapshot.paramMap.get('id');
    if (this.establecimientoId) {
      this.esEdicion = true;
      this.cargarDatosEstablecimiento(this.establecimientoId);
    }
  }

  cargarDatosEstablecimiento(id: string): void {
    this.establecimientoService.obtenerEstablecimientoPorId(id)
      .subscribe({
        next: (data) => {
          this.establecimientoForm.patchValue(data);
        },
        error: (err) => {
          this.mensajeError = 'Error al cargar los datos para edición.';
          console.error(err);
        }
      });
  }

  onSubmit(): void {
    this.mensajeExito = '';
    this.mensajeError = '';

    if (this.establecimientoForm.valid) {
      if (this.esEdicion && this.establecimientoId) {
        this.establecimientoService.actualizarEstablecimiento(this.establecimientoId, this.establecimientoForm.value)
          .subscribe({
            next: (res) => {
              this.mensajeExito = 'Establecimiento actualizado con éxito.';
            },
            error: (err) => {
              this.mensajeError = 'Error al actualizar: ' + (err.error?.message || 'Error desconocido.');
            }
          });
      } else {
        this.establecimientoService.crearEstablecimiento(this.establecimientoForm.value)
          .subscribe({
            next: (res) => {
              this.mensajeExito = 'Establecimiento creado con éxito.';
              this.establecimientoForm.reset();
            },
            error: (err) => {
              this.mensajeError = 'Error al crear: ' + (err.error?.message || 'Error desconocido.');
            }
          });
      }
    } else {
      this.mensajeError = 'Por favor, complete y valide todos los campos requeridos.';
    }
  }

  volver(): void {
    this.router.navigate(['/establecimiento/listar']);
  }
}