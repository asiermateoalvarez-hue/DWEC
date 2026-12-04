import { Injectable, signal } from '@angular/core';
import { ModeloEmpleado } from '../modelos/modelo-empleado';

@Injectable({
  providedIn: 'root'
})
export class ServicioEmpleadosService {
    empleados = signal<ModeloEmpleado[]>([
        { identificador: 1, nombre: 'Juan', apellidos: 'García López', becario: false },
        { identificador: 2, nombre: 'Ana', apellidos: 'Murillo López', becario: true },
        { identificador: 3, nombre: 'Diego', apellidos: 'Martín García', becario: true },
        { identificador: 4, nombre: 'Antonio', apellidos: 'Martín López', becario: false }
    ]);
}
