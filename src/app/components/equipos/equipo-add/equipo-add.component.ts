import { Component, OnInit } from '@angular/core';
import { EquiposService } from '../../../services/equipos.service';
import { Router, RouterModule } from '@angular/router';
import { Equipo } from '../../../entitys/equipo';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-equipo-add',
  imports: [FormsModule, RouterModule],
  templateUrl: './equipo-add.component.html',
  styleUrl: './equipo-add.component.css'
})
export class EquipoAddComponent implements OnInit{

  _id: any = '';
  nombre: string = '';
  fechaCreacion: Date = new Date();
  delegado: any = null;

  constructor(private equiposService: EquiposService,
    private router: Router
  ){}

  ngOnInit(): void {
    this.delegado = JSON.parse(localStorage.getItem('usuario') || '{}');  
  }

  addEquipo(){
    if(!this.nombre){
      // @ts-ignore
      Swal.fire({
        position: 'top',
        title: 'Ops.. Algo salió mal',
        text: 'El nombre del equipo es obligatorio',
        icon: 'error'
      });
      return;
    }

    let equipo = new Equipo(this._id, this.nombre, {_id: this.delegado.id, nombre: this.delegado.nombre}, this.fechaCreacion.toISOString());
    console.log(equipo);

    this.equiposService.crearEquipo(equipo).subscribe({
      next: () => {
        //@ts-ignore
        Swal.fire({
          position: 'top',
          title: 'Equipo creado con éxito',
          icon: 'success',
        }).then(() => {
          this.router.navigate(['/home-delegado']);
        });
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}
