import { ConflictException, Injectable } from '@nestjs/common';
import { UserService } from '../user.service';
import * as argon2 from 'argon2';
import { Prisma } from '../generated/prisma/client';

@Injectable()
export class AuthService {
  constructor(private readonly userService: UserService) {}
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
}
