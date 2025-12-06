import { Component, OnInit } from '@angular/core';
import { Equipo } from '../../../entitys/equipo';
import { EquiposService } from '../../../services/equipos.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { JugadoresService } from '../../../services/jugadores.service';
import { Jugador } from '../../../entitys/jugador';

@Component({
  selector: 'app-equipo-general',
  imports: [CommonModule, FormsModule],
  templateUrl: './equipo-general.component.html',
  styleUrl: './equipo-general.component.css'
})
export class EquipoGeneralComponent implements OnInit{

  equipos: Equipo[] = [];
  jugadores: Jugador[] = [];
  buscarNombreEquipo: string = '';
  equiposFiltrados: Equipo[] = [];

  constructor(private equiposService: EquiposService,
    private jugadoresService: JugadoresService
  ){}
  
  ngOnInit(): void {
    this.cargarEquipos();
    this.cargarJugadores();
  }

  filtrarEquipo(){
    let filtrados = this.equipos;
    
    if (this.buscarNombreEquipo.trim() !== ''){
        filtrados = filtrados.filter(a => a.nombre.toLowerCase().includes(this.buscarNombreEquipo.trim().toLowerCase())); 
      }
      this.equiposFiltrados = filtrados;
  };

  cargarEquipos(): void {
    this.equiposService.getEquipos().subscribe({
      next: (res) => {
        this.equipos = res,
        this.equiposFiltrados = res
      },
      error: err => console.error(err)
    });
  }

  cargarJugadores(): void {
    this.jugadoresService.getJugadores().subscribe({
      next: res => this.jugadores = res,
      error: err => console.error(err)
    });
  }

  contarJugadores(id: any){
  return this.jugadores.filter(j => j.equipoId?._id === id).length;
  }
}
