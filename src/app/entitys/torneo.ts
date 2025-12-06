import { Fase } from "./fase";

export class Torneo {
    constructor(
        public _id: string,
        public nombre: string,
        public fases: Fase[] = [],
        public fechaCreacion: string = new Date().toISOString()
    ){}
}
