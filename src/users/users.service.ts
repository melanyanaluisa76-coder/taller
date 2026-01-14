import { Injectable } from '@nestjs/common';
import { User } from './entities/user.entity';
@Injectable()
export class UsersService {
  // Simulamos una base de datos con un array en memoria
  // En producción usarías TypeORM, Prisma, etc.
  private users: User[] = [];

  // Contador para generar IDs únicos
  private idCounter = 1;
  /**
   * Crear un nuevo usuario
   * @param userData - Datos del usuario (sin id ni createdAt)
   * @returns El usuario creado
   */
  create(userData: Omit<User, 'id' | 'createdAt'>): User {
    const newUser: User = {
      id: this.idCounter++,  // Asigna ID y luego incrementa
      ...userData,           // Copia todos los datos recibidos
      createdAt: new Date(), // Fecha actual
    };

    this.users.push(newUser);  // Agrega al array
    return newUser;
  }
  /**
   * Buscar usuario por email
   * @param email - Email a buscar
   * @returns Usuario encontrado o undefined
   */
  findByEmail(email: string): User | undefined {
    return this.users.find(user => user.email === email);
  }
  /**
   * Buscar usuario por ID
   * @param id - ID a buscar
   * @returns Usuario encontrado o undefined
   */
  findById(id: number): User | undefined {
    return this.users.find(user => user.id === id);
  }
  /**
   * Obtener todos los usuarios SIN sus contraseñas
   * @returns Array de usuarios sin el campo password
   */
  findAll(): Omit<User, 'password'>[] {
    return this.users.map(user => {
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    });
  }
}