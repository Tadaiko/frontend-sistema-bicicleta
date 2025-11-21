import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EstablecimientoService } from '../../../servicios/establecimiento.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-listar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './listar.html',
  styleUrls: ['./listar.css']
})
export class ListarComponent implements OnInit {
  establecimientos: any[] = [];
  mensajeError: string = '';

  constructor(
    private establecimientoService: EstablecimientoService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.cargarEstablecimientos();
  }

  cargarEstablecimientos(): void {
    this.mensajeError = '';
    this.establecimientoService.listarEstablecimientos().subscribe({
      next: (data) => {
        this.establecimientos = data;
      },
      error: (err) => {
        this.mensajeError = 'Error al cargar los establecimientos. Verifique el servidor y el endpoint.';
        console.error('Error:', err);
      }
    });
  }

  eliminarEstablecimiento(id: string): void {
    if (confirm('¿Está seguro de que desea eliminar este establecimiento?')) {
      this.establecimientoService.eliminarEstablecimiento(id).subscribe({
        next: () => {
          alert('Establecimiento eliminado con éxito.');
          this.cargarEstablecimientos();
        },
        error: (err) => {
          this.mensajeError = 'Error al eliminar establecimiento.';
          console.error(err);
        }
      });
    }
  }
  
  volver(): void {
    this.router.navigate(['/']);
  }
}