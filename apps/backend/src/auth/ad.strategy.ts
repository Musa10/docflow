import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import LdapStrategy from 'passport-ldapauth';   // ✅ default import
import { UsersService } from '../users/users.service';
import { AuthService } from './auth.service';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AdStrategy extends PassportStrategy(LdapStrategy, 'ad') {
  constructor(
    private usersService: UsersService,
    private authService: AuthService,
    private configService: ConfigService,
  ) {
    super({
      server: {
        url: configService.get<string>('LDAP_URL'),
        bindDN: configService.get<string>('LDAP_BIND_DN'),
        bindCredentials: configService.get<string>('LDAP_BIND_PASS'),
        searchBase: configService.get<string>('LDAP_SEARCH_BASE'),
        searchFilter: '(sAMAccountName={{username}})',
      },
    });
  }

  async validate(user: any, done: Function) {
    const userRecord = await this.usersService.findOrCreate({
      externalId: user.objectGUID,
      fullName: user.cn,
      email: user.mail,
      role: 'employee',
      authProvider: 'ad',
    });

    return done(null, userRecord);
  }
}
