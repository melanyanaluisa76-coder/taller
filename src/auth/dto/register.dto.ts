import { IsEmail, IsString, MinLength, MaxLength } from 'class-validator';
export class RegisterDto {
    @IsString({ message: 'El nombre debe ser un texto' })
    @MinLength(2, { message: 'El nombre debe tener al menos 2 caracteres' })
    @MaxLength(50, { message: 'El nombre no puede tener más de 50 caracteres' })
    nombre: string;
    @IsEmail({}, { message: 'Debe proporcionar un email válido' })
    email: string;
    @IsString({ message: 'La contraseña debe ser un texto' })
    @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres' })
    password: string;
}