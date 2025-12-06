import { Component, OnInit } from '@angular/core';
import { Fase } from '../../../entitys/fase';
import { TorneosService } from '../../../services/torneos.service';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calendario',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './calendario.component.html',
  styleUrl: './calendario.component.css'
})
export class CalendarioComponent implements OnInit{

  torneoId: string = '';
  calendario: number = 0;
  fase: Fase | null = null;

  constructor(private torneoService: TorneosService,
    private router: ActivatedRoute
  ){}
  
  ngOnInit(): void {
    this.torneoId = this.router.snapshot.paramMap.get('torneoId')!;
    this.calendario = Number(this.router.snapshot.paramMap.get('calendario'));
    this.cargarTorneoId();
  }

  cargarTorneoId(): void {
    this.torneoService.getTorneoId(this.torneoId).subscribe({
      next: torneo => {
        this.fase = torneo.fases[this.calendario];
      }
    })
  }
}
