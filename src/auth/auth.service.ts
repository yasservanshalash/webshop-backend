import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { CreateUserDto } from 'src/users/users.dto';
import { SignInDto } from './auth.dto';
import { UsersService } from 'src/users/users.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(
        private jwtService: JwtService,
        private usersService: UsersService
    ) {}

    async signUp(payload: CreateUserDto) {
        const hashedPassword = await bcrypt.hash(payload.password, 10)
        const user = await this.usersService.create({...payload, password: hashedPassword})
        return user
    }

    async signIn(payload: SignInDto) {
        const user = await this.usersService.findByEmail(payload.email)
        if (!user) {
            throw new UnauthorizedException('there\'s no user with this email')
        }
        const isPasswordValid = await bcrypt.compare(payload.password, user.password)
        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid credentials')
        }

        const tokenPayload = {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
        }

        const { password, ...userWithoutPassword } = user;

        return {
            user: userWithoutPassword,
            access_token: await this.jwtService.signAsync(tokenPayload)
        }
    }
}
