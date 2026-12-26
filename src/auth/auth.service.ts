import { Injectable } from '@nestjs/common';
import { UserService } from '../user.service';
import * as argon2 from 'argon2';

@Injectable()
export class AuthService {
  constructor(private readonly userService: UserService) {}
  async register(email: string, password: string) {
    const normalized = email.trim().toLowerCase();
    const hash = await argon2.hash(password);
    const created = await this.userService.createUser({
      email: normalized,
      passwordHash: hash,
    });
    const { passwordHash, ...safe } = created;
    return safe;
  }
}
