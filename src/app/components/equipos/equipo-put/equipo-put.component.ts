import { Component, OnInit } from '@angular/core';
import { Equipo } from '../../../entitys/equipo';
import { EquiposService } from '../../../services/equipos.service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-equipo-put',
  imports: [RouterModule, CommonModule, FormsModule],
  templateUrl: './equipo-put.component.html',
  styleUrl: './equipo-put.component.css'
})
export class EquipoPutComponent implements OnInit {

  equipo!: Equipo;
  nombre: string = '';
  delegado: any = null;
  
  constructor(private equiposService: EquiposService,
    private router: Router,
    private route: ActivatedRoute
  ){}

  ngOnInit(): void {
    this.delegado = JSON.parse(localStorage.getItem('usuario') || '{}');
    const equipoId = this.route.snapshot.params['id'];
    
    if(equipoId){
    this.getEquipo(equipoId); 
    } else {
    console.error("No se pasó el ID del equipo en la ruta");
  }
}

  getEquipo(id: string){
    this.equiposService.getEquipoId(id).subscribe({
      next: (res) => {
        this.equipo = res;
        this.nombre = res.nombre;
      }, 
      error: (err) => {
        console.error(err);
      }
    });
  }

  actualizarEquipo() {
    if(!this.equipo){
      console.error('Equipo no cargado');
      return;
    }

    if(!this.nombre){
      //@ts-ignore
      Swal.fire({
        position: 'top',
        title: 'Ops.. Algo salió mal',
        text: 'El nombre del equipo es obligatorio',
        icon: 'error'
      });
      return;
    }
    const equipoActualizado: Equipo = new Equipo(this.equipo._id, this.nombre, {_id: this.delegado.id, nombre: this.delegado.nombre}, this.equipo.fechaCreacion);

    this.equiposService.actualizarEquipo(this.equipo._id, equipoActualizado).subscribe({
      next: () => {
        //@ts-ignore
        Swal.fire({
          position: 'top',
          title: 'Equipo actualizado con éxito',
          icon: 'success'
        }).then(() => {
          this.router.navigate(['/home-delegado']);
        });
      },
      error: (err) => console.error(err)
    });
  }
}