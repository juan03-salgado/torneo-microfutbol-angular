import { Component, OnInit } from '@angular/core';
import { JugadoresService } from '../../../services/jugadores.service';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Jugador } from '../../../entitys/jugador';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-jugadores-detalles',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './jugadores-detalles.component.html',
  styleUrl: './jugadores-detalles.component.css'
})
export class JugadoresDetallesComponent implements OnInit {

  jugador!: Jugador;

  constructor(private jugadoresService: JugadoresService,
    private route: ActivatedRoute, 
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.jugadoresService.getJugadorId(id).subscribe(j => this.jugador = j);
  }
}
