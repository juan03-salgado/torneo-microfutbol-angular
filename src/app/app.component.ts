import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit{

  usuario: any = null;

  constructor(private router: Router){}

  ngOnInit(): void {
    this.obtenerUsuario();
  }

  obtenerLogin(): boolean {
    return this.router.url === '/login'
  }

  esAdmin(): boolean {
    return localStorage.getItem('rol') === 'Administrador';
  }

  esDelegado(): boolean {
    return localStorage.getItem('rol') === 'Delegado';
  }

  obtenerUsuario() {
    const data = localStorage.getItem('usuario');
    if (data) {
      this.usuario = JSON.parse(data);
    }
  }

logout(): void {
  //@ts-ignore
    Swal.fire({
      position: 'top',
      icon: 'warning',
      title: '¿Estas seguro de que deseas cerrar sesion?',
      showCancelButton: true,
      confirmButtonText: 'Confirmar', 
      cancelButtonText: 'Cancelar'
  }).then((result: any) => {
      if(result.isConfirmed){
      localStorage.removeItem('logueado');
      localStorage.removeItem('rol');
      this.router.navigate(["/home-publico"]);
      }
    });
  }
  
}
