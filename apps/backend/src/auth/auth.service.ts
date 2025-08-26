import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { User } from '../users/users.entity';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  generateJwt(user: User) {
    const payload = { sub: user.id, role: user.role, authProvider: user.authProvider };
    return {
      accessToken: this.jwtService.sign(payload),
      user,
    };
  }
}
