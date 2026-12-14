import { Component, inject } from '@angular/core';
import { ServicioEmpleados } from '../../servicios/servicio-empleados';
import { CommonModule } from '@angular/common';
import { Empleado } from '../empleado/empleado';

@Component({
  imports: [Empleado, CommonModule],
  selector: 'app-listado-empleados',
  styleUrl: './listado-empleados.css',
  templateUrl: './listado-empleados.html',
})
export class ListadoEmpleados {

  empleadosService = inject(ServicioEmpleados);

}
