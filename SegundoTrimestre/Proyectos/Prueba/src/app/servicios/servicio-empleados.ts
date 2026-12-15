import { Injectable, signal } from '@angular/core';
import { ModeloEmpleado } from '../modelos/modelo-empleado';

@Injectable({
  providedIn: 'root'
})
export class ServicioEmpleados {
    empleados = signal<ModeloEmpleado[]>([
        { identificador: 1, nombre: 'Juan', apellidos: 'García López', becario: false, visible: true },
        { identificador: 2, nombre: 'Ana', apellidos: 'Murillo López', becario: true, visible: true },
        { identificador: 3, nombre: 'Diego', apellidos: 'Martín García', becario: true, visible: true },
        { identificador: 4, nombre: 'Antonio', apellidos: 'Martín López', becario: false, visible: true }
    ]);

    getEmpleadoById(id: number): ModeloEmpleado | undefined {
        const empleadosActuales =  this.empleados();
        return empleadosActuales.find(empleado => empleado.identificador === id);
    }
}
