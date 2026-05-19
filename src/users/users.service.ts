import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { CreateUserDto, UpdateUserDto } from './users.dto';

@Injectable()
export class UsersService {
    constructor(private readonly usersRepository: UsersRepository) {}    
    async create(data: CreateUserDto) {
        const user = await this.usersRepository.findByEmail(data.email);
        if (user) {
            throw new BadRequestException('User already exists');
        }
        return this.usersRepository.create(data);
    }

    async findAll() {
        return this.usersRepository.findAll();
    }

    async findById(id: string) {
        const user = await this.usersRepository.findById(id);
        if (!user) {
            throw new NotFoundException('User not found');
        }
        return user;
    }

    async findByEmail(email: string) {
        const user = await this.usersRepository.findByEmail(email);
        if (!user) {
            throw new NotFoundException('There is no account associated with this email');
        }
        return user;
    }
    
    async update(id: string, data: UpdateUserDto) {
        return this.usersRepository.update(id, data);
    }

    async delete(id: string) {
        return this.usersRepository.delete(id);
    }
}
