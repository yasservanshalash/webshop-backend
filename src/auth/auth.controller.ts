import { Body, Controller, HttpCode, HttpStatus, Inject, Post, Res } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignInDto, SignUpDto } from './auth.dto';
import { UserRole } from 'generated/prisma/enums';
import express from 'express';

@Controller('auth')
export class AuthController {
    constructor(@Inject(AuthService) private readonly authService: AuthService) {}

    @HttpCode(HttpStatus.OK)
    @Post('signup')
    signUp(@Body() signUpDto: SignUpDto) {
        const payload = {
            name: signUpDto.name,
            email: signUpDto.email,
            password: signUpDto.password,
            role: signUpDto.role || UserRole.CUSTOMER,
            createdAt: new Date(),
        }
        return this.authService.signUp(payload);
    }

    @HttpCode(HttpStatus.OK)
    @Post('signin')
    async signIn(
        @Body() signInDto: SignInDto,
        @Res({ passthrough: true }) res: express.Response,
    ) {
        const { access_token, user } = await this.authService.signIn(signInDto);
        res.cookie('access_token', access_token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 1000 * 60 * 60 * 24 * 30,
            sameSite: 'strict',
        });
        return { user };
    }
}
