import { Component, OnInit } from '@angular/core';
import { Equipo } from '../../../entitys/equipo';
import { Jugador } from '../../../entitys/jugador';
import { EquiposService } from '../../../services/equipos.service';
import { JugadoresService } from '../../../services/jugadores.service';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TorneosService } from '../../../services/torneos.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home-delegado',
  imports: [RouterModule, CommonModule, FormsModule],
  templateUrl: './home-delegado.component.html',
  styleUrl: './home-delegado.component.css'
})
export class HomeDelegadoComponent implements OnInit {

  equipo!: Equipo | null;
  jugadores: Jugador[] = [];
  usuario: any = null;
  torneos: any[] = [];
  mostrarTorneos = false;
  
  constructor(private equiposService: EquiposService,
    private jugadoresService: JugadoresService,
    private torneosService: TorneosService
  ){}

  ngOnInit(): void {
    this.usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
    this.EquipoDelegado();
  }

  EquipoDelegado(): void{
    this.equiposService.getDelegadoEquipo(this.usuario.id).subscribe({
      next: (res) => {
        this.equipo = res;
        localStorage.setItem('equipo', JSON.stringify(this.equipo)); 
        this.getJugadoresDelegado(this.equipo!._id);
      },
      error: (err) => console.error(err)
    });
  }

  verTorneos() {
    this.mostrarTorneos = !this.mostrarTorneos;
    if(this.mostrarTorneos) {
      this.cargarTorneos();
    }
  }

  cargarTorneos() {
    this.torneosService.getTorneos().subscribe({
      next: (data) => {
        this.torneos = data;
      },
      error: (err) => console.error(err)
    });
  }

  inscribirEquipo(torneoId: string){
    if (!this.equipo) {
    //@ts-ignore
    Swal.fire({
      position: 'top',
      title: 'Selecciona un torneo',
      icon: 'warning'
    });
    return
  }

  this.equiposService.inscribirEquipo(this.equipo!._id, torneoId).subscribe({
    next: (res) => {
      this.equipo = res,
      //@ts-ignore
        Swal.fire({
          position: 'top',
          title: 'Equipo inscrito',
          text: 'Tu equipo ha sido inscrito correctamente',
          icon: 'success'
        });
      },
      error: (err) => console.error(err)
    });
  }

  getJugadoresDelegado(equipoId: string): void{
    this.jugadoresService.getPorEquipo(equipoId).subscribe({
      next: (res) => this.jugadores = res,
      error: (err) => console.error(err)
    });
  }

  deleteEquipo(id: string) {
  // @ts-ignore
  Swal.fire({
    position: 'top',
    title: '¿Estás seguro?',
    text: "¡No podrás revertir esto!",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: '¡Sí, bórralo!'
  }).then((result: any) => {
    if (result.isConfirmed) {
      this.equiposService.eliminarEquipo(id).subscribe(
        () => this.EquipoDelegado()
      );
      // @ts-ignore
      Swal.fire({
        position: 'top',
        title: '¡Eliminado!',
        text: 'El Equipo ha sido eliminado correctamente.',
        icon: 'success'
      });
    }
  });
}

  deleteJugador(id: string) {
  // @ts-ignore
  Swal.fire({
    position: 'top',
    title: '¿Estás seguro?',
    text: "¡No podrás revertir esto!",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: '¡Sí, bórralo!'
  }).then((result: any) => {
    if (result.isConfirmed) {
      this.jugadoresService.eliminarJugador(id).subscribe(
        () => this.getJugadoresDelegado(this.equipo!._id)
      );
      // @ts-ignore
      Swal.fire({
        position: 'top',
        title: '¡Eliminado!',
        text: 'El jugador ha sido eliminado correctamente.',
        icon: 'success'
      });
    }
  });
}

  salirTorneo() {
    if(!this.equipo){
      return;
    } 

  //@ts-ignore
  Swal.fire({
    position: 'top',
    title: '¿Salir del torneo?',
    text: 'Tu equipo quedará sin torneo asignado.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Sí, salir',
    cancelButtonText: 'Cancelar'
    }).then((result: any) => {
    if (result.isConfirmed) {
    const equipoActualizado = {...this.equipo!, torneoId: null};

    this.equiposService.actualizarEquipo(this.equipo!._id, equipoActualizado).subscribe({
      next: () => {
        this.equipo = equipoActualizado;
        //@ts-ignore
          Swal.fire({
            position: 'top',
            title: 'Has salido del torneo',
            icon: 'success',
          });
        },
        error: (err) => console.error(err)
      });
    }
  });
}
}
