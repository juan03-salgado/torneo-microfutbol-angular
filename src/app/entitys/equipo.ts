export class Equipo {
    constructor(
        public _id: string,
        public nombre: string,

        public delegadoId: {
            _id: string,
            nombre: string,
        }, 

        public fechaCreacion: string,
        public torneoId?: {_id: string, nombre: string} | null
    ){}
}
