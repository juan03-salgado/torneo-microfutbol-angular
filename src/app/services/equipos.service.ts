import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Equipo } from '../entitys/equipo';

@Injectable({
  providedIn: 'root'
})
export class EquiposService {

  private api: string = 'http://localhost:4000/equipos';

  constructor(private http: HttpClient) { }

  getEquipos(): Observable<Equipo[]> {
    return this.http.get<Equipo[]>(this.api);
  }

  getEquipoId(id: string): Observable<Equipo> {
    return this.http.get<Equipo>(`${this.api}/${id}`);
  }

  getDelegadoEquipo(delegadoId: string): Observable<Equipo>{
    return this.http.get<Equipo>(`${this.api}/delegado/${delegadoId}`);
  }

  crearEquipo(equipo: FormData | any): Observable<any> {
    return this.http.post(`${this.api}`, equipo);
  }

  actualizarEquipo(id: string, equipo: FormData | any): Observable<any> {
    return this.http.put<any>(`${this.api}/${id}`, equipo);
  }

  inscribirEquipo(equipoId: string, torneoId: string): Observable<any>{
    return this.http.put(`${this.api}/${equipoId}/inscribir`, { torneoId });
  }

  eliminarEquipo(id: string): Observable<any> {
    return this.http.delete<any>(`${this.api}/${id}`);
  }
}
