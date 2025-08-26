import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-openidconnect';
import { UsersService } from '../users/users.service';
import { AuthService } from './auth.service';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class UaepassStrategy extends PassportStrategy(Strategy, 'uaepass') {
  constructor(
    private usersService: UsersService,
    private authService: AuthService,
    private configService: ConfigService, // <-- inject ConfigService
  ) {
    super({
      issuer: 'https://stg-id.uaepass.ae/idshub',
      authorizationURL: configService.get<string>('UAEPASS_AUTH_URL'),
      tokenURL: configService.get<string>('UAEPASS_TOKEN_URL'),
      userInfoURL: configService.get<string>('UAEPASS_USERINFO_URL'),
      clientID: configService.get<string>('UAEPASS_CLIENT_ID'),
      clientSecret: configService.get<string>('UAEPASS_CLIENT_SECRET'),
      callbackURL: configService.get<string>('UAEPASS_CALLBACK_URL'),
      scope: ['urn:uae:digitalid:profile:general'],
    });
  }

  async validate(issuer: string, profile: any, done: Function) {
    const emiratesId = profile.sub;
    const fullName = profile['name:en'] || profile.name;
    const email = profile.email;

    const user = await this.usersService.findOrCreate({
      externalId: emiratesId,
      fullName,
      email,
      role: 'citizen',
      authProvider: 'uaepass',
    });

    return done(null, user);
  }
}
