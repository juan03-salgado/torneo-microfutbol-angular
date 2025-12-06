import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Torneo } from '../entitys/torneo';

@Injectable({
  providedIn: 'root'
})
export class TorneosService {

  private api: string = "http://localhost:4000/torneos" 

  constructor(private http: HttpClient) { }

  getTorneos(): Observable<Torneo[]>{
    return this.http.get<Torneo[]>(this.api);
  }

  getTorneoId(id: string): Observable<Torneo> {
    return this.http.get<Torneo>(`${this.api}/${id}`);
  }

  crearTorneo(torneo: FormData | any): Observable<any> {
    return this.http.post(this.api, torneo);
  }
  
  eliminarTorneo(id: string): Observable<any> {
    return this.http.delete(`${this.api}/${id}`);
  }

  agregarFase(idTorneo: string, fase: any): Observable<any> {
    return this.http.post(`${this.api}/${idTorneo}/fases`, fase);
  }

  actualizarFase(idTorneo: string, idFase: string, datos: any): Observable<any> {
    return this.http.put(`${this.api}/${idTorneo}/fases/${idFase}`, datos);
  }
  
  eliminarFase(torneoId: string, faseId: string): Observable<any> {
    return this.http.delete(`${this.api}/${torneoId}/fases/${faseId}`);
  }

  generarEliminatorias(idTorneo: string, idFase: string): Observable<any>{
    return this.http.post(`${this.api}/${idTorneo}/fases/${idFase}/eliminacion`, {});
  }
  generarCalendario(idTorneo: string, idFase: string): Observable<any> {
    return this.http.post(`${this.api}/${idTorneo}/fases/${idFase}/calendario`, {});
  }
}
