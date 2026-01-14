import {
    Injectable,
    ConflictException,
    UnauthorizedException
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';
@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,  // Inyección de dependencia
        private jwtService: JwtService,      // Inyección de dependencia
    ) { }
    /**
     * REGISTRO DE USUARIO
     * 1. Verifica que el email no exista
     * 2. Hashea la contraseña
     * 3. Crea el usuario
     * 4. Retorna usuario sin contraseña
     */
    async register(registerDto: RegisterDto) {
        const { nombre, email, password } = registerDto;
        // Paso 1: Verificar si el email ya existe
        const existingUser = this.usersService.findByEmail(email);
        if (existingUser) {
            throw new ConflictException('El email ya está registrado');
        }
        // Paso 2: Hashear la contraseña
        // bcrypt.hash(contraseña, saltRounds)
        // saltRounds = 10: número de veces que se procesa (más = más seguro pero más lento)
        const hashedPassword = await bcrypt.hash(password, 10);
        // Paso 3: Crear el usuario
        const newUser = this.usersService.create({
            nombre,
            email,
            password: hashedPassword,
        });
        // Paso 4: Retornar sin la contraseña
        const { password: _, ...userWithoutPassword } = newUser;

        return {
            message: 'Usuario registrado exitosamente',
            user: userWithoutPassword,
        };
    }
    /**
     * LOGIN DE USUARIO
     * 1. Busca usuario por email
     * 2. Verifica contraseña
     * 3. Genera token JWT
     * 4. Retorna token y datos del usuario
     */
    async login(loginDto: LoginDto) {
        const { email, password } = loginDto;
        // Paso 1: Buscar usuario
        const user = this.usersService.findByEmail(email);
        if (!user) {
            throw new UnauthorizedException('Credenciales inválidas');
        }
        // Paso 2: Verificar contraseña
        // bcrypt.compare(contraseñaPlana, contraseñaHasheada)
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new UnauthorizedException('Credenciales inválidas');
        }
        // Paso 3: Generar token JWT
        const payload = {
            sub: user.id,       // "sub" es estándar JWT para el ID del usuario
            email: user.email,
            nombre: user.nombre,
        };

        const access_token = this.jwtService.sign(payload);
        // Paso 4: Retornar token y usuario
        const { password: _, ...userWithoutPassword } = user;

        return {
            message: 'Login exitoso',
            access_token,
            user: userWithoutPassword,
        };
    }
    /**
     * OBTENER PERFIL
     * Retorna información del usuario autenticado
     * @param userId - ID del usuario (viene del token)
     */
    getProfile(userId: number) {
        const user = this.usersService.findById(userId);
        if (!user) {
            throw new UnauthorizedException('Usuario no encontrado');
        }
        const { password: _, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }
}