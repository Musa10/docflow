import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, AuthProvider, UserRole } from './users.entity';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private repo: Repository<User>) {}

  // Find a user by ID
  async findById(id: number): Promise<User> {
    const user = await this.repo.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  // Find a user by externalId + authProvider
  async findByExternalId(externalId: string, provider: AuthProvider) {
    return this.repo.findOne({ where: { externalId, authProvider: provider } });
  }

  // Create or update user after login
  async findOrCreate(data: {
    externalId: string;
    fullName: string;
    email?: string;
    role: UserRole;
    authProvider: AuthProvider;
  }): Promise<User> {
    let user = await this.findByExternalId(data.externalId, data.authProvider);

    if (!user) {
      user = this.repo.create(data);
    } else {
      // update changed fields
      user.fullName = data.fullName;
      if (data.email) user.email = data.email;
    }

    return this.repo.save(user);
  }
}
