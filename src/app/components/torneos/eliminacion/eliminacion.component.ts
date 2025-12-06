import { Component, OnInit } from '@angular/core';
import { TorneosService } from '../../../services/torneos.service';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-eliminacion',
  imports: [CommonModule],
  templateUrl: './eliminacion.component.html',
  styleUrl: './eliminacion.component.css'
})
export class EliminacionComponent implements OnInit {

  fase: any;
  torneoId!: string;
  faseId!: string;

  constructor(private torneoService: TorneosService,
    private route: ActivatedRoute
  ){}
  
  ngOnInit(): void {
    this.torneoId = this.route.snapshot.paramMap.get('torneoId')!;
    this.faseId = this.route.snapshot.paramMap.get('faseId')!;

    this.torneoService.getTorneoId(this.torneoId).subscribe({
      next: (res) => {
        this.fase = res.fases.find((fase: any) => fase._id === this.faseId);
      }
    })
  }

  generarEliminacion(){
    this.torneoService.generarEliminatorias(this.torneoId, this.faseId).subscribe({
      next: (res) => {
        console.log('Eliminatorias generadas:', res);
        this.fase = res.fase;
      }
    });
  }

  seleccionarGanador(index: number, ganador: string) {
    this.fase.calendario[index].ganador = ganador;

    if(this.fase.calendario.every((p: any) => p.ganador)){
      this.siguienteRonda();
    }
  }

  siguienteRonda(){
    const ganadores = this.fase.calendario.map((p:any) => p.ganador);
      if(ganadores.length <= 1) {
      //@ts-ignore
      Swal.fire({
        position: 'top',
        title: 'Partido finalizado',
        text: 'El ganador es ' + ganadores[0],
      })
    return;
  }
  
  this.fase.calendario = [];
  for (let i = 0; i < ganadores.length; i += 2) {
    this.fase.calendario.push({
      equipo1: ganadores[i],
      equipo2: ganadores[i + 1],
      ganador: null
      });
    }
  }
}
