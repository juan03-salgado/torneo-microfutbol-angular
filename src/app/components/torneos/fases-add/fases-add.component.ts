import { Component, OnInit } from '@angular/core';
import { Fase } from '../../../entitys/fase';
import { TorneosService } from '../../../services/torneos.service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { EquiposService } from '../../../services/equipos.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-fases-add',
  standalone: true,
  imports: [RouterModule, CommonModule, FormsModule],
  templateUrl: './fases-add.component.html',
  styleUrl: './fases-add.component.css'
})
export class FasesAddComponent implements OnInit{

  torneoId: string = '';
  _id: string = '';
  nombre: string = '';
  tipo: "Liga" | "Grupos" | "Eliminacion" | "" = "";
  equipos: any[] = [];
  equiposSeleccionados: string[] = [];
  fecha: string = '';
  
  constructor(private torneoService: TorneosService,
    private equiposService: EquiposService,
    private router: Router,
    private route: ActivatedRoute
  ){}

  ngOnInit(): void {
    this.torneoId = this.route.snapshot.paramMap.get('torneoId')!;

    this.equiposService.getEquipos().subscribe({
      next: res => this.equipos = res
    });
  }

  addFase(){
    if(!this.nombre || !this.tipo || this.equiposSeleccionados.length === 0 || !this.fecha){
      // @ts-ignore
      Swal.fire({
        position: 'top',
        title: 'Error',
        text: 'Complete todos los campos y seleccione equipos',
        icon: 'error'
      });
      return;
    }

    const equiposFormateados = this.equipos.filter(e => this.equiposSeleccionados.includes(e._id)).map(e => ({_id: e._id, nombre: e.nombre}));

    let fases = new Fase(this._id ,this.nombre, this.tipo, equiposFormateados, [{ fecha: this.fecha, equipoA: '', equipoB: '' }]);
    console.log(fases);

    this.torneoService.agregarFase(this.torneoId, fases).subscribe({
      next: () => {
        //@ts-ignore
         Swal.fire({
        position: 'top',
        title: 'Fase creada con exito',
        icon: 'success'
      }).then(() => {
        this.router.navigate([`/torneos/${this.torneoId}/fases`]);
      })
      }
    })
  };
}
