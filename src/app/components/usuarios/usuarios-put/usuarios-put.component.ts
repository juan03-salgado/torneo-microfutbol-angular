import { Component, OnInit } from '@angular/core';
import { UsuariosService } from '../../../services/usuarios.service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Usuario } from '../../../entitys/usuario';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-usuarios-put',
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './usuarios-put.component.html',
  styleUrl: './usuarios-put.component.css'
})
export class UsuariosPutComponent implements OnInit{

  usuario: Usuario = new Usuario('', '', '', '', 'Delegado', new Date().toISOString());

  constructor(private usuariosService: UsuariosService, 
    private router: Router,
    private route: ActivatedRoute
  ){}
  
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if(id){
      this.usuariosService.getUsuarioById(id).subscribe({
        next: (res) => this.usuario = res,
        error: (err) => console.error(err)
      });
    }
  }

   updateUsuario() {
    if (!this.usuario.nombre || !this.usuario.email || !this.usuario.contrasena) {
      // @ts-ignore
      Swal.fire({
        position: 'top',
        title: 'Ops.. Algo salió mal',
        text: 'Por favor, complete todos los campos requeridos',
        icon: 'error'
      });
      return;
    }
    
    this.usuariosService.actualizarUsuario(this.usuario._id, this.usuario).subscribe({
      next: () => {
        //@ts-ignore
        Swal.fire({
          position: 'top',
          title: 'Usuario actualizado con éxito',
          icon: 'success'
        }).then(() => {
          this.router.navigate(['/usuarios']);
        });
      },
      error: (err) => console.error(err)
    });
  }
}
