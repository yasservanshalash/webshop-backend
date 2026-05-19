import { Body, Controller, Delete, Get, Inject, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto, UpdateUserDto } from './users.dto';
import { AuthGuard } from 'src/auth/auth.guard';
import { SuperUserGuard } from './gaurds/superUserGuard';

@Controller('users')
export class UsersController {
    constructor(@Inject(UsersService) private readonly usersService: UsersService) {}

    @Post()
    create(@Body() data: CreateUserDto) {
        return this.usersService.create(data);
    }
    @UseGuards(AuthGuard, SuperUserGuard)
    @Get()
    findAll() {
        return this.usersService.findAll();
    }

    @UseGuards(AuthGuard, SuperUserGuard)
    @Get(':id')
    findById(@Param('id') id: string) {
        return this.usersService.findById(id);
    }

    @UseGuards(AuthGuard, SuperUserGuard)
    @Get('email/:email')
    findByEmail(@Param('email') email: string) {
        return this.usersService.findByEmail(email);
    }

    @UseGuards(AuthGuard, SuperUserGuard)
    @Patch(':id')
    update(@Param('id') id: string, @Body() data: UpdateUserDto) {
        return this.usersService.update(id, data);
    }

    @UseGuards(AuthGuard, SuperUserGuard)
    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.usersService.delete(id);
    }
}
