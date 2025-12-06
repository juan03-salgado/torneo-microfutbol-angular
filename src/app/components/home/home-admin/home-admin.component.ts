import { Component, OnInit } from '@angular/core';
import { UsuariosService } from '../../../services/usuarios.service';
import { JugadoresService } from '../../../services/jugadores.service';
import { EquiposService } from '../../../services/equipos.service';
import { RouterModule } from '@angular/router';
import { Usuario } from '../../../entitys/usuario';
import { Equipo } from '../../../entitys/equipo';
import { CommonModule } from '@angular/common';
import { Torneo } from '../../../entitys/torneo';
import { TorneosService } from '../../../services/torneos.service';

@Component({
  selector: 'app-home-admin',
  imports: [CommonModule, RouterModule],
  templateUrl: './home-admin.component.html',
  styleUrl: './home-admin.component.css'
})
export class HomeAdminComponent implements OnInit{

  usuario: any = null;
  usuarios: Usuario[] = [];
  equipos: Equipo[] = [];
  jugadorPendiente: any[] = [];
  torneos: Torneo[] = [];

  constructor(private usuariosService: UsuariosService,
    private jugadoresService: JugadoresService,
    private equiposService: EquiposService,
    private torneosService: TorneosService
  ){}
  
  ngOnInit(): void {
    this.listUsuarios();
    this.listEquipos();
    this.jugadoresPendientes();
    this.listTorneos();
  }

  listUsuarios(): void {
    this.usuariosService.getUsuarios().subscribe({
      next: (res) => this.usuarios = res,
      error: (err) => console.error(err)
    });
  };

  listEquipos(): void {
    this.equiposService.getEquipos().subscribe({
      next: (res) => this.equipos = res,
      error: (err) => console.error(err)
    });
  };

  jugadoresPendientes(): void {
    this.jugadoresService.getPorEstado('Pendiente').subscribe({
      next: (res) => this.jugadorPendiente = res,
      error: (err) => console.error(err)
    });
  };

  validarJugador(id: string): void {
    this.jugadoresService.validarJugador(id).subscribe({
      next: () => this.jugadoresPendientes(),
      error: (err) => console.error(err)
    });
  }

  rechazarJugador(id: string, motivo: string): void {
    this.jugadoresService.rechazarJugador(id, motivo).subscribe({
      next: () => this.jugadoresPendientes(),
      error: (err) => console.error(err)
    });
  }

  listTorneos(): void {
    this.torneosService.getTorneos().subscribe({
      next: (res) => this.torneos = res,
      error: (err) => console.error(err)
    });
  }
}
