import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
  Request
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
@Controller('auth')  // Todas las rutas empiezan con /auth
export class AuthController {
  constructor(private readonly authService: AuthService) { }
  /**
   * POST /auth/register
   * Registro de nuevo usuario
   * ✅ Ruta PÚBLICA (sin @UseGuards)
   */
  @Post('register')
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }
  /**
   * POST /auth/login
   * Inicio de sesión
   * ✅ Ruta PÚBLICA (sin @UseGuards)
   */
  @Post('login')
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }
  /**
   * GET /auth/profile
   * Obtener perfil del usuario autenticado
   * 🔒 Ruta PROTEGIDA (con @UseGuards)
   */
  @UseGuards(JwtAuthGuard)  // ⚠️ Requiere token válido
  @Get('profile')
  getProfile(@Request() req) {
    // req.user viene de JwtStrategy.validate()
    return {
      message: 'Perfil obtenido exitosamente',
      user: req.user,
    };
  }
  /**
   * GET /auth/protected
   * Ejemplo de otra ruta protegida
   * 🔒 Ruta PROTEGIDA (con @UseGuards)
   */
  @UseGuards(JwtAuthGuard)
  @Get('protected')
  protectedRoute(@Request() req) {
    return {
      message: `¡Hola ${req.user.nombre}! Esta es una ruta protegida.`,
      timestamp: new Date().toISOString(),
      userId: req.user.userId,
    };
  }
}