import { Component, OnInit } from '@angular/core';
import { Fase } from '../../../entitys/fase';
import { Torneo } from '../../../entitys/torneo';
import { TorneosService } from '../../../services/torneos.service';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-fases-list',
  standalone: true,
  imports: [RouterModule, CommonModule, FormsModule],
  templateUrl: './fases-list.component.html',
  styleUrl: './fases-list.component.css'
})
export class FasesListComponent implements OnInit {

  fase: Fase[] = [];
  torneo: Torneo | null = null;
  torneoId: string = '';
  
  constructor(private torneoService: TorneosService,
    private router: ActivatedRoute
  ){}
  
  ngOnInit(): void {
    this.torneoId = this.router.snapshot.paramMap.get('torneoId')!;
    this.cargarFases();
  }

  cargarFases(): void{
    this.torneoService.getTorneoId(this.torneoId).subscribe({
      next: (res) => {
        this.torneo = res;
        this.fase = res.fases;
      },
      error: (err) => console.error(err)
    });
  }

  deleteFases(_id: string) {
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
      this.torneoService.eliminarFase(this.torneoId, _id).subscribe(
        () => this.cargarFases()
      );
    }
  });
}

  editFases(fase: Fase) {
    console.log(fase);                                                
    this.torneoService.actualizarFase(this.torneoId,fase._id, fase).subscribe(    
     () => this.cargarFases()                                         
    );
  }
}
