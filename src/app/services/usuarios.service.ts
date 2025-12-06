import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Usuario } from '../entitys/usuario';

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {

  private api: string = "http://localhost:4000/usuarios";

  constructor(private http: HttpClient) {}

  getUsuarios(): Observable<Usuario[]>{
    return this.http.get<Usuario[]>(this.api);
  }

  getUsuarioById(id: string): Observable<Usuario>{
    return this.http.get<Usuario>(`${this.api}/${id}`);
  }

  crearUsuario(usuario: Usuario): Observable<Usuario>{
    return this.http.post<Usuario>(this.api, usuario);
  }

  actualizarUsuario(id: string, usuario: Usuario): Observable<any>{
    return this.http.put<any>(`${this.api}/${id}`, usuario);
  }

  eliminarUsuario(id: string): Observable<any>{
    return this.http.delete<any>(`${this.api}/${id}`);
  }

  login(nombre: string, contrasena: string): Observable<any>{
    return this.http.post<any>(`${this.api}/login`, { nombre, contrasena });
  }

}
