import { Component, OnInit } from '@angular/core';
import { TorneosService } from '../../../services/torneos.service';
import { Router, RouterModule } from '@angular/router';
import { Fase } from '../../../entitys/fase';
import { Torneo } from '../../../entitys/torneo';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-torneos-add',
  imports: [RouterModule, CommonModule, FormsModule],
  templateUrl: './torneos-add.component.html',
  styleUrl: './torneos-add.component.css'
})
export class TorneosAddComponent implements OnInit{

  _id: string = '';
  nombre: string = '';
  fases: Fase[] = [];
  fechaCreacion: Date = new Date();
  
  constructor(private torneosService: TorneosService,
    private router: Router
  ){}

  ngOnInit(): void {
  }

  addTorneo(){
    if(!this.nombre || !this.fases || !this.fechaCreacion){
    //@ts-ignore
      Swal.fire({
        position: 'top',
        title: 'Ops.. Algo salio mal',
        text: 'Por favor, complete todos los campos requeridos',
        icon: 'error'
    });
    return;
  }
  
  let torneo = new Torneo(this._id, this.nombre, this.fases, this.fechaCreacion.toISOString());
  console.log(torneo);

  this.torneosService.crearTorneo(torneo).subscribe({
    next: () => {
      //@ts-ignore
      Swal.fire({
        position: 'top',
        title: 'Torneo creado con exito',
        icon: 'success',
      }).then(() => {
      this.router.navigate(['/torneos']);
      });
    },
    error: (err) => {
      console.error("Error al crear el torneo", err);
      //@ts-ignore
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: err?.error?.message || 'No se pudo crear el torneo'
      });
    }
  });
}
}
