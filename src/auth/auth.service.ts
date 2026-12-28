import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { UserService } from '../user.service';
import * as argon2 from 'argon2';
import { Prisma } from '../generated/prisma/client';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}
  async register(email: string, password: string) {
    const normalized = email.trim().toLowerCase();
    const hash = await argon2.hash(password);
    try {
      const created = await this.userService.createUser({
        email: normalized,
        passwordHash: hash,
      });
      const { passwordHash, ...safe } = created;
      return safe;
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Email is already in use!');
      }
      throw error;
    }
  }

  async login(email: string, password: string) {
    const normalized = email.trim().toLowerCase();
    const user = await this.userService.user({ email: normalized });
    if (!user) {
      throw new UnauthorizedException('Not authorized!');
    }
    const passwordValid = await argon2.verify(user.passwordHash, password);
    if (!passwordValid) {
      throw new UnauthorizedException('Not authorized!');
    }

    const payload = { sub: user.id };
    return { accessToken: await this.jwtService.signAsync(payload) };
  }
}
