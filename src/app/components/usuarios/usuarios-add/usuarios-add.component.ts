import { Component, OnInit } from '@angular/core';
import { Usuario } from '../../../entitys/usuario';
import { UsuariosService } from '../../../services/usuarios.service';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-usuarios-add',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './usuarios-add.component.html',
  styleUrl: './usuarios-add.component.css'
})
export class UsuariosAddComponent implements OnInit{

  _id: any;
  nombre: string = '';
  email: string = '';
  contrasena: string = '';
  rol: "Delegado" | "Administrador" = "Delegado";
  fechaCreacion: Date = new Date();

  constructor(private usuariosService: UsuariosService,
    private router: Router
  ){}

  ngOnInit(): void {
  }

  addUsuario(){
    if(!this.nombre || !this.email || !this.contrasena){
      // @ts-ignore
      Swal.fire({
        position: 'top',
        title: 'Ops.. Algo salio mal',
        text: 'Por favor, complete todos los campos requeridos',
        icon: 'error'
    });
      return;
    }

    let usuario = new Usuario(this._id, this.nombre, this.email, this.contrasena, this.rol, this.fechaCreacion.toISOString());
    console.log(usuario);

    this.usuariosService.crearUsuario(usuario).subscribe({
      next: () => {
      //@ts-ignore
      Swal.fire({
        position: 'top',
        title: 'Usuario creado con exito',
        icon: 'success',
      }).then(() => {
      this.router.navigate(['/usuarios']);
      });
      }
    });
  }
}
