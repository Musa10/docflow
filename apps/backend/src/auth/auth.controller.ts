import { Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  // UAE Pass Login
  @Get('uaepass')
  @UseGuards(AuthGuard('uaepass'))
  loginUaePass() {
    // redirect to UAE Pass
  }

  @Get('uaepass/callback')
  @UseGuards(AuthGuard('uaepass'))
  callbackUaePass(@Req() req) {
    return this.authService.generateJwt(req.user);
  }

  // Employee Login (AD)
  @Post('employee/login')
  @UseGuards(AuthGuard('ad'))
  loginEmployee(@Req() req) {
    return this.authService.generateJwt(req.user);
  }
}
