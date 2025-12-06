export class Usuario {
    constructor(
        public _id: string,
        public nombre: string,
        public email: string,
        public contrasena: string,
        public rol: "Administrador" | "Delegado",
        public fechaCreacion: string
    ){}
}
