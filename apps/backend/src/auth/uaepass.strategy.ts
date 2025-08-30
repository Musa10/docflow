// auth/strategies/uaepass.strategy.ts
import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-oauth2';
import { ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';

@Injectable()
export class UAEPassStrategy extends PassportStrategy(Strategy, 'uaepass') {
  constructor(
    private configService: ConfigService,
    private authService: AuthService,
  ) {
    super({
      authorizationURL: configService.get<string>('UAEPASS_AUTH_URL'),
      tokenURL: configService.get<string>('UAEPASS_TOKEN_URL'),
      clientID: configService.get<string>('UAEPASS_CLIENT_ID'),
      clientSecret: configService.get<string>('UAEPASS_CLIENT_SECRET'),
      callbackURL: configService.get<string>('UAEPASS_REDIRECT_URI'),
      // scope: configService.get<string>('UAEPASS_SCOPE').split(' '),
    });
  }

  async validate(accessToken: string, refreshToken: string, profile: any) {
    // Get user info from UAE Pass
    const userInfo = await this.fetchUserInfo(accessToken);

    // Find or create user in your database
    const user = await this.authService.validateUAEPassUser(userInfo);

    return user;
  }

  private async fetchUserInfo(accessToken: string): Promise<any> {
    const userInfoUrl = this.configService.get<string>('UAEPASS_USERINFO_URL');

    if (!userInfoUrl) {
      throw new Error('UAEPASS_USERINFO_URL is not configured');
    }

    const response = await fetch(userInfoUrl, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch user info from UAE Pass');
    }

    return response.json();
  }
}
