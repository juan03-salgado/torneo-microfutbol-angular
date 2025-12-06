import { Component, OnInit } from '@angular/core';
import { UsuariosService } from '../../../services/usuarios.service';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login-usuarios',
  imports: [FormsModule, RouterModule],
  templateUrl: './login-usuarios.component.html',
  styleUrl: './login-usuarios.component.css'
})
export class LoginUsuariosComponent implements OnInit{

  nombre: string = '';
  contrasena: string = '';

  constructor(private usuariosService: UsuariosService,
    private router: Router
  ){}
  
  ngOnInit(): void {
  }

  login(): void {
    if(!this.nombre || !this.contrasena){
      // @ts-ignore
      Swal.fire({
      position: 'top',
      icon: 'info',
      title: 'Campos vacios',
      text: 'Digite un usuario y una contraseña'
      });
      return;
    };
    this.usuariosService.login(this.nombre, this.contrasena).subscribe({
      next: (res) => {
        const usuario = res.usuario;

        //@ts-ignore
        Swal.fire({
          position: 'top',
          icon: 'success',
          title: 'Bienvenido ' + res.usuario.nombre,
          text: 'has iniciado sesión correctamente'
        }).then(() => {
          localStorage.setItem('logueado', 'true');
          localStorage.setItem('rol', res.usuario.rol);
          localStorage.setItem('usuario', JSON.stringify(res.usuario));

          if(res.usuario.rol === 'Administrador'){
            this.router.navigate(['/home-admin']);

          } else if(res.usuario.rol === 'Delegado'){
            this.router.navigate(['/home-delegado']);
            
          } else {
            this.router.navigate(['/home-usuarios']);
          }
        });
      }, error: (err) => {
        //@ts-ignore
        Swal.fire({
          position: 'top',
          icon: 'error',
          title: 'Error al iniciar sesión',
          text: err.error.message || 'Usuario o contraseña incorrectos'
        })
      }
    });
  }
}
