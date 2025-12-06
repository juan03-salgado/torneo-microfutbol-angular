import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Jugador } from '../entitys/jugador';

@Injectable({
  providedIn: 'root'
})
export class JugadoresService {

  private api: string = 'http://localhost:4000/jugadores';

  constructor(private http: HttpClient) { }

  getJugadores(): Observable<Jugador[]> {
    return this.http.get<Jugador[]>(this.api);
  }

  getJugadorId(id: string): Observable<Jugador>{
    return this.http.get<Jugador>(`${this.api}/${id}`);
  }

  getPorEquipo(equipoId: string): Observable<Jugador[]>{
    return this.http.get<Jugador[]>(`${this.api}/equipo/${equipoId}`);
  } 

  getPorEstado(estado: string): Observable<Jugador[]> {
    return this.http.get<Jugador[]>(`${this.api}/estado/${estado}`);
  }

  crearJugador(jugador: FormData | any): Observable<any>{
    return this.http.post(`${this.api}`, jugador);
  }

  actualizarJugador(id: string, jugador: FormData | any): Observable<any>{
    return this.http.put<any>(`${this.api}/${id}`, jugador);
  }

  eliminarJugador(id: string): Observable<any>{
    return this.http.delete<any>(`${this.api}/${id}`);
  }

  subirFoto(id: string, foto: File): Observable<any>{
    const formData: FormData = new FormData();
    formData.append("foto", foto);
    return this.http.post(`${this.api}/${id}/foto`, formData);
  }

  subirDocumentos(id: string, documentos: File[]): Observable<any> {
    const formData = new FormData();
    documentos.forEach(doc => formData.append("documentos", doc));
    return this.http.post(`${this.api}/${id}/documentos`, formData);
  }

  validarJugador(id: string): Observable<any> {
    return this.http.put(`${this.api}/${id}/validar`, {});
  }

  rechazarJugador(id: string, motivo: string): Observable<any> {
    return this.http.put(`${this.api}/${id}/rechazar`, { motivo });
  }
}
