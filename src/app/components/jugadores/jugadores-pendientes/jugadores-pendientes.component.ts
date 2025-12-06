import { Component, OnInit } from '@angular/core';
import { JugadoresService } from '../../../services/jugadores.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-jugadores-pendientes',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './jugadores-pendientes.component.html',
  styleUrl: './jugadores-pendientes.component.css'
})
export class JugadoresPendientesComponent implements OnInit {

  jugadorPendiente: any[] = [];
  motivoRechazo: { [key: string]: string } = {}; 

  constructor(private jugadoresService: JugadoresService){}
  
  ngOnInit(): void {
    this.jugadoresPendientes();
  }

  jugadoresPendientes(): void {
    this.jugadoresService.getPorEstado('Pendiente').subscribe({
      next: (res) => {
        console.log(res); 
        this.jugadorPendiente = res;  
      },
      error: (err) => console.error(err)
    });
  };

  validarJugador(id: string): void {
    this.jugadoresService.validarJugador(id).subscribe({
      next: () => this.jugadoresPendientes(),
      error: (err) => console.error(err)
    });
  }

  rechazarJugador(id: string): void {
    const motivo = this.motivoRechazo[id] || 'No especificado';
    this.jugadoresService.rechazarJugador(id, motivo).subscribe({
      next: () => {
        this.jugadoresPendientes();
        delete this.motivoRechazo[id];
      },
      error: (err) => console.error(err)
    });
  }

verDocumento(doc: string) {
  if (!doc) return;
  const url = `http://localhost:4000/uploads/${doc}`;
  window.open(url, '_blank');
}

}
