import { Component, OnInit } from '@angular/core';
import { JugadoresService } from '../../../services/jugadores.service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Jugador } from '../../../entitys/jugador';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-jugadores-put',
  standalone: true,
  imports: [RouterModule, CommonModule, FormsModule],
  templateUrl: './jugadores-put.component.html',
  styleUrl: './jugadores-put.component.css'
})
export class JugadoresPutComponent implements OnInit{

  jugador?: Jugador;
  documentos: File[] = [];
  foto?: File;

  constructor(private jugadoresService: JugadoresService, 
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    this.jugadoresService.getJugadorId(id).subscribe(j => this.jugador = j);
  }

  subirDocumentos(event: any) {
    this.documentos = Array.from(event.target.files);
  }

  subirFoto(event: any){
    this.foto = event.target.files[0];
  }

  updateJugador(): void {
    if (!this.jugador){
      return;
    }  

    const formData = new FormData();
    formData.append('nombre', this.jugador.nombre);
    formData.append('cedula', this.jugador.cedula);
    formData.append('fechaNacimiento', this.jugador.fechaNacimiento);
    formData.append('tipoJugador', this.jugador.tipoJugador);
    formData.append('numero', this.jugador.numero.toString());
    formData.append('delegadoJugador', this.jugador.delegadoJugador ? 'true' : 'false');
    formData.append('equipoId', this.jugador.equipoId._id.toString());

    if(this.foto){
      formData.append('foto', this.foto);
    } 
    this.documentos.forEach(doc => formData.append('documentos', doc));

    this.jugadoresService.actualizarJugador(this.jugador._id, formData).subscribe({
      next: () => {
        //@ts-ignore
        Swal.fire({
          position: 'top',
          title: 'Jugador actualizado con éxito',
          icon: 'success'
        }).then(() => {
          this.router.navigate(['/home-delegado']);
        })
      }, 
        error: (err) => {
        // @ts-ignore
        Swal.fire({
          position: 'top',
          title: 'Error al actualizar el jugador',
          text: err?.error?.message,
          icon: 'error'
        });
      }
    })
  }
}
