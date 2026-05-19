import { User } from "generated/prisma/client";
import { CreateUserDto, UpdateUserDto } from "./users.dto";

export interface IUsersRepository {
    create(data: CreateUserDto): Promise<User>;
    findAll(): Promise<User[]>;
    findById(id: string): Promise<User | null>;
    findByEmail(email: string): Promise<User | null>;
    update(id: string, data: UpdateUserDto): Promise<User>;
}

export interface IUsersService {
    create(data: CreateUserDto): Promise<User>;
    findAll(): Promise<User[]>;
    findOne(id: string): Promise<User>;
    update(id: string, data: UpdateUserDto): Promise<User>;
    delete(id: string): Promise<void>;
}