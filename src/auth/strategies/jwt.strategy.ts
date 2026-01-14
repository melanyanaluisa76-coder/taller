import { Injectable, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, ExtractJwt } from 'passport-jwt';

// Clave secreta para firmar/validar tokens (en producción usar variable de entorno)
export const JWT_SECRET = 'mi_clave_super_secreta_cambiar_en_produccion';

// Estrategia para validar tokens JWT
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor() {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), // Extrae token del header Authorization
            ignoreExpiration: false,  // Rechaza tokens expirados
            secretOrKey: JWT_SECRET,  // Clave para validar firma
        });
    }

    // Este método se ejecuta automáticamente si el token es válido
    // El payload es lo que se guardó al crear el token (id, email)
    async validate(payload: any) {
        // Lo que retornemos aquí estará disponible en request.user
        return { userId: payload.sub, email: payload.email };
    }
}

// Guard para proteger rutas (usa JwtStrategy automáticamente)
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
    canActivate(context: ExecutionContext) {
        // Llama al método de la clase padre (AuthGuard)
        // Esto ejecuta automáticamente JwtStrategy
        return super.canActivate(context);
    }
    handleRequest(err: any, user: any, info: any) {
        // Si hay error o no hay usuario, lanzar excepción
        if (err || !user) {
            throw err || new UnauthorizedException('Token inválido o expirado');
        }
        return user;
    }
}