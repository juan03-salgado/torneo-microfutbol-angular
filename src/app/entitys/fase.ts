export class Fase {
  constructor(
    public _id: string = '', 
    public nombre: string = '',
    public tipo: "Liga" | "Grupos" | "Eliminacion" | "" = "",
    public equipos: { _id: string, nombre: string }[] = [],
    public calendario: { fecha: string, equipoA: string, equipoB: string }[] = []
  ) {}
}