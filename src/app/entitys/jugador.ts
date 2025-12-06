export class Jugador {
    constructor(
        public _id: string,
        public nombre: string,
        public cedula: string,
        public fechaNacimiento: string,
        public tipoJugador: "Habitante" | "Propietario" | "Policia" | "Docente-Dorado" | "Docente-Vallejo",
        public numero: number,

        public equipoId: {
            _id: string,
            nombre: string
        },

        public documentos: string[],
        public estado: 'Pendiente' | 'Validado' | 'Rechazado',
        public motivoRechazo: string | null,
        public delegadoJugador: boolean,
        public fechaCreacion: string,
        public foto?: string,
    ){}
}
