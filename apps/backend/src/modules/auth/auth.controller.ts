import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { JwtPayload } from '@funny-farm/shared';

class RegisterBody {
  @IsEmail() email!: string;
  @IsString() @MinLength(8) password!: string;
  @IsString() @MinLength(2) displayName!: string;
}

class LoginBody {
  @IsEmail() email!: string;
  @IsString() password!: string;
}

class GuestBody {
  @IsString() deviceId!: string;
}

class RefreshBody {
  @IsString() refreshToken!: string;
}

class GoogleStubBody {
  @IsString() googleId!: string;
  @IsEmail() email!: string;
  @IsString() displayName!: string;
}

class LogoutBody {
  @IsString() refreshToken!: string;
}

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post('register')
  @Throttle({ default: { limit: 5, ttl: 60000 } })
  register(@Body() body: RegisterBody) {
    return this.auth.register(body.email, body.password, body.displayName);
  }

  @Post('login')
  @Throttle({ default: { limit: 10, ttl: 60000 } })
  login(@Body() body: LoginBody) {
    return this.auth.login(body.email, body.password);
  }

  @Post('guest')
  guest(@Body() body: GuestBody) {
    return this.auth.guestLogin(body.deviceId);
  }

  @Post('google')
  googleStub(@Body() body: GoogleStubBody) {
    return this.auth.googleLoginStub(body.googleId, body.email, body.displayName);
  }

  @Post('refresh')
  refresh(@Body() body: RefreshBody) {
    return this.auth.refresh(body.refreshToken);
  }

  @Post('logout')
  @UseGuards(JwtAuthGuard)
  logout(@Body() body: LogoutBody, @CurrentUser() user: JwtPayload) {
    return this.auth.logout(body.refreshToken, user.sessionId);
  }
}
