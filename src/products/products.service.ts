import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { ProductsRepository } from './products.repository';
import { StoresService } from 'src/stores/stores.service';
import { CreateProductDto, UpdateProductDto } from './products.dto';
import { UserRole } from '@prisma/client';

@Injectable()
export class ProductsService {
    constructor(
        private readonly productsRepository: ProductsRepository,
        private readonly storeService: StoresService,
    ) {}

    async create(user: any, data: CreateProductDto) {
        const store = await this.storeService.findById(data.storeId)
        const userId = user.id
        const userIsOwner = store.ownerId === userId
        const isAdmin = user.role === UserRole.ADMIN || user.role === UserRole.SUPER_ADMIN
        if (!userIsOwner && !isAdmin) {
            throw new ForbiddenException('You are not allowed to create a product for this store')
        }
        const productExists = await this.productsRepository.findBySlug(data.slug)
        if (productExists) {
            throw new BadRequestException('Product already exists')
        }
        return this.productsRepository.create(data)
    }

    async findAll(page?: number, limit?: number) {
        if (!page || !limit) {
            return this.productsRepository.findAll()
        }
        const products = await this.productsRepository.findAll(page, limit)
        return products
    }

    async findById(id: string) {
        const product = await this.productsRepository.findById(id)
        if (!product) {
            throw new NotFoundException('Product not found')
        }
        return product
    }

    async findBySlug(slug: string) {
        const product = await this.productsRepository.findBySlug(slug)
        if (!product) {
            throw new NotFoundException('Product not found')
        }
        return product
    }
    
    async update(id: string, user: any, data: UpdateProductDto) {
        const product = await this.findById(id)
        const userId = user.id
        const isOwner = product.store.ownerId === userId
        const isAdmin = user.role === UserRole.ADMIN || user.role === UserRole.SUPER_ADMIN
        if (!isOwner && !isAdmin) {
            throw new ForbiddenException('You are not allowed to update this product')
        }
        return this.productsRepository.update(id, data)
    }

    async delete(id: string, user: any) {
        const product = await this.findById(id)
        const userId = user.id
        const isOwner = product.store.ownerId === userId
        const isAdmin = user.role === UserRole.ADMIN || user.role === UserRole.SUPER_ADMIN
        if (!isOwner && !isAdmin) {
            throw new ForbiddenException('You are not allowed to delete this product')
        }
        return this.productsRepository.delete(id)
    }
}
