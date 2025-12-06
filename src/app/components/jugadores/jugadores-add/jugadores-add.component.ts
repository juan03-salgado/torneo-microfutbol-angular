import { Component, OnInit } from '@angular/core';
import { JugadoresService } from '../../../services/jugadores.service';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-jugadores-add',
  standalone: true,
  imports: [RouterModule, FormsModule, CommonModule],
  templateUrl: './jugadores-add.component.html',
  styleUrl: './jugadores-add.component.css'
})
export class JugadoresAddComponent implements OnInit{

  nombre: string = '';
  cedula: string = '';
  fechaNacimiento: string = '';
  tipoJugador: "Habitante" | "Propietario" | "Policia" | "Docente-Dorado" | "Docente-Vallejo" = "Habitante";
  numero: number | null = null;
  documentos: File[] = [];
  foto?: File;
  equipoId: string = '';
  delegadoJugador: boolean = false;

  constructor(private jugadoresService: JugadoresService,
    private router: Router
  ){}
  
  ngOnInit(): void {
    const equipo = JSON.parse(localStorage.getItem('equipo') || 'null');
    this.equipoId = equipo._id;
  }

  subirFoto(event: any) {
    this.foto = event.target.files[0];
  }

  subirDocumentos(event: any) {
    this.documentos = Array.from(event.target.files);
  }

  addJugador(){
    if (!this.nombre || !this.cedula || !this.fechaNacimiento || !this.numero) {
      // @ts-ignore
      Swal.fire({
        position: 'top',
        title: 'Ops.. Algo salio mal',
        text: 'Por favor, complete todos los campos requeridos',
        icon: 'error'
    });
      return;
    }

    const formData = new FormData();
    formData.append('nombre', this.nombre);
    formData.append('cedula', this.cedula);
    formData.append('fechaNacimiento', this.fechaNacimiento);
    formData.append('tipoJugador', this.tipoJugador);
    formData.append('numero', this.numero.toString());
    formData.append('equipoId', this.equipoId);
    formData.append('delegadoJugador', this.delegadoJugador ? 'true' : 'false');

    if (this.foto){
      formData.append('foto', this.foto);
  } 
    this.documentos.forEach(doc => formData.append('documentos', doc));
    
    this.jugadoresService.crearJugador(formData).subscribe({
      next: () => {
        //@ts-ignore
        Swal.fire({
          position: 'top',
          title: 'Jugador creado',
          text: 'El jugador ha sido creado exitosamente',
          icon: 'success'
        }).then(() => {
          this.router.navigate(['/home-delegado']);
        }) 
      },
       error: (err) => {
        //@ts-ignore
        Swal.fire({
          position: 'top',
          title: 'Error al actualizar el jugador',
          text: err?.error?.message,
          icon: 'error'
        });
      }
    });
}
}
