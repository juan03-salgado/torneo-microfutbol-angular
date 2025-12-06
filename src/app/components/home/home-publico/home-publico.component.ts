import { Component, OnInit } from '@angular/core';
import { EquiposService } from '../../../services/equipos.service';
import { JugadoresService } from '../../../services/jugadores.service';
import { TorneosService } from '../../../services/torneos.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Equipo } from '../../../entitys/equipo';
import { Jugador } from '../../../entitys/jugador';
import { Torneo } from '../../../entitys/torneo';
import { Fase } from '../../../entitys/fase';

@Component({
  selector: 'app-home-publico',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './home-publico.component.html',
  styleUrl: './home-publico.component.css'
})
export class HomePublicoComponent implements OnInit {

  equipos: Equipo[] = [];
  jugadores: Jugador[] = [];
  torneos: Torneo[] = [];
  buscarNombreJugador: string = '';
  buscarNombreTorneo: string = '';
  faseSeleccionada: Fase | null = null;

  constructor(private equiposService: EquiposService,
    private jugadoresService: JugadoresService,
    private torneosService: TorneosService 
  ){}
  
  ngOnInit(): void {
    this.cargarEquipos();
    this.cargarTorneos();
    this.cargarJugadores();
  }

  
  mostrarCalendario(fase: Fase) {
    this.faseSeleccionada = fase;
  }

   cargarEquipos(): void {
    this.equiposService.getEquipos().subscribe({
      next: res => this.equipos = res,
      error: err => console.error(err)
    });
  }

  cargarJugadores(): void {
    this.jugadoresService.getJugadores().subscribe({
      next: res => this.jugadores = res.filter(j => j.estado === 'Validado'),
      error: err => console.error(err)
    });
  }

  cargarTorneos(): void {
    this.torneosService.getTorneos().subscribe({
      next: res => this.torneos = res,
      error: err => console.error(err)
    });
  }

  jugadoresPorEquipo(equipoId: string): Jugador[] {
    return this.jugadores.filter(j => j.equipoId?._id === equipoId);
  }

  filtrarJugadores(): void {
    const term = this.buscarNombreJugador.trim().toLowerCase();
    if (!term) {
      this.cargarJugadores();
    } else {
      this.jugadores = this.jugadores.filter(j => j.nombre.toLowerCase().includes(term));
    }
  }

  filtrarTorneos(): Torneo[] {
    const term = this.buscarNombreTorneo.trim().toLowerCase();
    return term ? this.torneos.filter(t => t.nombre.toLowerCase().includes(term)) : this.torneos;
  }
}
