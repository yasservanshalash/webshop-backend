import { Inject, Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { CreateStoreDto, UpdateStoreDto } from "./stores.dto";

@Injectable()
export class StoresRepository {
    constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

    create(ownerId: string, data: CreateStoreDto) {
        return this.prisma.store.create({
            data: {
                ...data,
                ownerId
            },
        });
    }

    findAll(page?: number, limit?: number) {
        if (!page || !limit) {
            return this.prisma.store.findMany({
                include: {
                    owner: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                            role: true,
                        },
                    },
                    products: true
                }
            });
        }
        const skip = (page - 1) * limit;

        return this.prisma.store.findMany({
            skip,
            take: limit,
            include: {
                owner: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        role: true,
                    },
                },
                products: true
            }
        });
        
    }

    findById(id: string) {
        return this.prisma.store.findUnique({
            where: { id },
            include: {
                owner: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        role: true,
                    },
                },
                products: true
            }
        });
    }

    findBySlug(slug: string) {
        return this.prisma.store.findUnique({
            where: { slug }
        })
    }

    update(id: string, data: UpdateStoreDto) {
        return this.prisma.store.update({
            where: { id },
            data
        })
    }

    delete(id: string) {
        return this.prisma.store.delete({
            where: { id }
        })
    }
}