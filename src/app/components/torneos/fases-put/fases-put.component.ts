import { Component, OnInit } from '@angular/core';
import { TorneosService } from '../../../services/torneos.service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { EquiposService } from '../../../services/equipos.service';
import { Fase } from '../../../entitys/fase';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-fases-put',
  imports: [RouterModule, FormsModule, CommonModule],
  templateUrl: './fases-put.component.html',
  styleUrl: './fases-put.component.css'
})
export class FasesPutComponent implements OnInit {

  fase: Fase = new Fase('', '', '', [], [{fecha: '', equipoA: '', equipoB: ''}]);
  torneoId: string = '';
  faseId: string = '';
  equipos: any[] = [];
  equiposSeleccionados: string[] = [];
  
  constructor(private torneoService: TorneosService,
    private equipoService: EquiposService,
    private router: Router,
    private route: ActivatedRoute
  ){}
  
  ngOnInit(): void {
    this.torneoId = this.route.snapshot.paramMap.get('torneoId')!;
    this.faseId = this.route.snapshot.paramMap.get('faseId')!;

    this.cargarEquipos();

    this.torneoService.getTorneoId(this.torneoId).subscribe({
      next: torneo => {
        const f = torneo.fases.find(f => f._id === this.faseId);
        if(f){
          this.fase = f;
          this.equiposSeleccionados = f.equipos.map(e => e._id);
        }
      },
      error: err => console.error(err)
    });
  }

  cargarEquipos(){
    this.equipoService.getEquipos().subscribe({
      next: res => this.equipos = res
  });
}

  actualizarFase(){
    if(!this.fase.nombre || !this.fase.tipo || this.equiposSeleccionados.length === 0){
      // @ts-ignore
      Swal.fire({
        position: 'top',
        title: 'Ops.. Algo salió mal',
        text: 'Por favor, complete todos los campos requeridos',
        icon: 'error'
      });
      return;
    }

    const equiposFormateados = this.equipos.filter(e => this.equiposSeleccionados.includes(e._id)).map(e => e._id);

    const faseActualizada = {
      nombre: this.fase.nombre,
      tipo: this.fase.tipo,
      equipos: equiposFormateados,
      calendario: this.fase.calendario.map(c => ({
        ...c, fecha: c.fecha ? new Date(c.fecha).toISOString(): ""
      })) 
    };

    this.torneoService.actualizarFase(this.torneoId ,this.faseId, faseActualizada).subscribe({
      next: () => {
        // @ts-ignore
        Swal.fire({
          position: 'top',
          title: 'Fase actualizada con éxito',
          icon: 'success'
        }).then(() => {
          this.router.navigate([`/torneos/${this.torneoId}/fases`]);
        });
      },
      error: err => console.error(err)
    });
  }
}
