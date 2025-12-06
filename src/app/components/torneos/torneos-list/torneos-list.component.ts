import { Component, OnInit } from '@angular/core';
import { Torneo } from '../../../entitys/torneo';
import { TorneosService } from '../../../services/torneos.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-torneos-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './torneos-list.component.html',
  styleUrl: './torneos-list.component.css'
})
export class TorneosListComponent implements OnInit {

  torneos: Torneo[] = [];
  torneosFiltrados: Torneo[] = [];
  buscarNombreTorneo: string = '';

  constructor(private torneoService: TorneosService){}
  
  ngOnInit(): void {
    this.listTorneos();
  }

  listTorneos(): void {
    this.torneoService.getTorneos().subscribe({
      next: (res) => {
        this.torneos = res,
        this.torneosFiltrados = res;     
      },
      error: (err) => console.error(err)
    });
  };

  filtrarTorneo(){
    let filtrados = this.torneos;
    
    if (this.buscarNombreTorneo.trim() !== ''){
        filtrados = filtrados.filter(a => a.nombre.toLowerCase().includes(this.buscarNombreTorneo.trim().toLowerCase())); 
      }
      this.torneosFiltrados = filtrados;
  };

  deleteTorneo(id: string){
    //@ts-ignore
    Swal.fire({
      position: 'top',
      title: '¿Estás seguro?',
      text: "¡No podrás revertir esto!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: '¡Sí, bórralo!'
    }).then((result: any) => {
      if(result.isConfirmed){
        this.torneoService.eliminarTorneo(id).subscribe(
          () => this.listTorneos(),
          () => this.filtrarTorneo()
      );
      //@ts-ignore
      Swal.fire({
        position: 'top',
        title: '¡Eliminado!',
        text: 'El torneo ha sido eliminado correctamente.',
        icon: 'success'
        });
      }
    })
  };
}
