import { IsEmail, MaxLength, IsString } from 'class-validator';

export class LoginDto {
  @IsEmail()
  email: string;

  @IsString()
  @MaxLength(64)
  password: string;
}
