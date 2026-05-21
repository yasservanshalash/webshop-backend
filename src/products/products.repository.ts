import { Inject, Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { CreateProductDto, UpdateProductDto } from "./products.dto";

@Injectable()
export class ProductsRepository {
    constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

    create(data: CreateProductDto) {
        return this.prisma.product.create({
            data
        });
    }

    findAll(page?: number, limit?: number) {
        if (!page || !limit) {
            return this.prisma.product.findMany({
                include: {
                    store: true
                }
            });
        }
        const skip = (page - 1) * limit;
        return this.prisma.product.findMany({
            skip,
            take: limit,
            include: {
                store: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        });
    }

    findById(id: string) {
        return this.prisma.product.findUnique({
            where: { id },
            include: {
                store: true
            }
        });
    }

    findBySlug(slug: string) {
        return this.prisma.product.findUnique({
            where: { slug },
            include: {
                store: true
            }
        });
    }

    update(id: string, data: UpdateProductDto) {
        return this.prisma.product.update({
            where: { id },
            data,
        });
    }
    
    delete(id: string) {
        return this.prisma.product.delete({
            where: { id },
        });
    }
}
