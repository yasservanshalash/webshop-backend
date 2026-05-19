import { Inject, Injectable } from "@nestjs/common";
import { IUsersRepository } from "./users.interface";
import { CreateUserDto, UpdateUserDto } from "./users.dto";
import { User, UserRole } from "generated/prisma/client";
import { PrismaService } from "src/prisma/prisma.service";

@Injectable()
export class UsersRepository implements IUsersRepository {
    constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

    create(data: CreateUserDto) {
        console.log(data);
        return this.prisma.user.create({
            data: {
                email: data.email,
                password: data.password,
                name: data.name,
                role: data.role || UserRole.CUSTOMER,
            },
        });
    }

    findAll() {
        return this.prisma.user.findMany();
    }

    findById(id: string) {
        return this.prisma.user.findUnique({
            where: { id },
        });
    }

    findByEmail(email: string) {
        return this.prisma.user.findUnique({
            where: { email },
        });
    }

    update(id: string, data: UpdateUserDto) {
        return this.prisma.user.update({
            where: { id },
            data
        });
    }

    delete(id: string) {
        return this.prisma.user.delete({
            where: { id },
        });
    }
}