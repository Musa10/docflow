// auth/auth.service.ts
import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUAEPassUser(uaepassUser: any) {
    // Extract relevant information from UAE Pass response
    const { sub: uaepassId, email, name, phone_number } = uaepassUser;

    // Check if user already exists
    let user = await this.usersService.findByUAEPassId(uaepassId);

    if (!user) {
      // Create new user if doesn't exist
      user = await this.usersService.create({
        uaepassId,
        email,
        name,
        phone: phone_number,
        // Add other fields as needed
      });
    }

    return user;
  }

  async login(user: any) {
    const payload = { 
      username: user.email, 
      sub: user.id,
      uaepassId: user.uaepassId 
    };
    
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    };
  }
}