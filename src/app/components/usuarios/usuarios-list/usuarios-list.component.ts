import { Component, OnInit } from '@angular/core';
import { UsuariosService } from '../../../services/usuarios.service';
import { Usuario } from '../../../entitys/usuario';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-usuarios-list',
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './usuarios-list.component.html',
  styleUrl: './usuarios-list.component.css'
})
export class UsuariosListComponent implements OnInit {

  usuarios: Usuario[] = [];
  usuariosFiltrados: Usuario[] = [];
  buscarNombreUsuario: string = '';

  constructor(private usuariosService: UsuariosService){}
  
  ngOnInit(): void {
    this.listUsuarios();
  }

  filtrarUsuarios(){
    let filtrados = this.usuarios;
    
    if (this.buscarNombreUsuario.trim() !== ''){
        filtrados = filtrados.filter(a => a.nombre.toLowerCase().includes(this.buscarNombreUsuario.trim().toLowerCase())); 
      }
      this.usuariosFiltrados = filtrados;
  }

  listUsuarios(): void {
    this.usuariosService.getUsuarios().subscribe({
      next: (res) => {
      this.usuarios = res;
      this.usuariosFiltrados = res;
      console.log("Usuarios cargados:", this.usuarios);
    },
      error: (err) => console.error(err)
    });
  };

  deleteUsuario(id: string) {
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
      this.usuariosService.eliminarUsuario(id).subscribe(
        () => this.listUsuarios()
      );
      // @ts-ignore
      Swal.fire({
        position: 'top',
        title: '¡Eliminado!',
        text: 'El usuario ha sido eliminado correctamente.',
        icon: 'success'
      });
    }
  });
}

editUsuario(usuario: Usuario) {
    console.log(usuario);                                                
    this.usuariosService.actualizarUsuario(usuario._id, usuario).subscribe(    
     () => this.listUsuarios()                                         
    );
  }
}
