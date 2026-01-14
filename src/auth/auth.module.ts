import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module';
import { JwtStrategy, JWT_SECRET } from './strategies/jwt.strategy';
@Module({
  imports: [
    UsersModule,        // Para usar UsersService
    PassportModule,     // Sistema de autenticación
    JwtModule.register({
      secret: JWT_SECRET,             // Clave para firmar tokens
      signOptions: { expiresIn: '24h' },  // Token válido por 24 horas
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],  // Servicios disponibles
  exports: [JwtModule],   // Exporta para usar en otros módulos
})
export class AuthModule { }