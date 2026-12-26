import { MinLength, IsEmail, IsString, MaxLength } from 'class-validator';

export class RegisterDto {
  @IsEmail()
  email: string;

  @IsString()
  @MaxLength(64)
  @MinLength(8)
  password: string;
}
