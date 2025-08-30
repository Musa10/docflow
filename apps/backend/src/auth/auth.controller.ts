// auth/auth.controller.ts
import { Controller, Get, Req, Res, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './auth.service';
import type { Response } from 'express'; // Changed to import type

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Get('uaepass')
  @UseGuards(AuthGuard('uaepass'))
  async uaepassLogin() {
    // This will redirect to UAE Pass login
  }

  @Get('uaepass/callback')
  @UseGuards(AuthGuard('uaepass'))
  async uaepassCallback(@Req() req, @Res() res: Response) {
    // Successful authentication, redirect or return JWT
    const result = await this.authService.login(req.user);

    // Redirect to frontend with token (adjust URL as needed)
    res.redirect(
      `http://localhost:3000/login/success?token=${result.access_token}`,
    );
  }

  // Handle login failure
  @Get('uaepass/failure')
  uaepassFailure() {
    return { message: 'UAEPass authentication failed' };
  }

  // auth/auth.controller.ts
  @Get('logout')
  logout(@Res() res: Response) {
    // Clear your app's authentication cookie
    res.clearCookie('auth_token');

    // Redirect to UAE Pass's official logout endpoint
    // This ensures the user is logged out from UAE Pass itself
    const uaePassLogoutUrl =
      process.env.UAEPASS_LOGOUT || 'https://stg-id.uaepass.ae/idshub/logout';

    // Optional: Add a post_logout_redirect_uri to return to your app after logout
    const postLogoutRedirectUri = encodeURIComponent(
      `${process.env.FRONTEND_HOST}/login`,
    );
    const fullLogoutUrl = `${uaePassLogoutUrl}?post_logout_redirect_uri=${postLogoutRedirectUri}`;

    res.redirect(fullLogoutUrl);
  }
}
