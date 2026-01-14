export class User {
    id: number;            // ID único (auto-incrementado)
    nombre: string;        // Nombre completo del usuario
    email: string;         // Email (único, usado para login)
    password: string;      // Contraseña hasheada
    createdAt: Date;       // Fecha de creación
}
