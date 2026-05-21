import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { StoresRepository } from './stores.repository';
import { CreateStoreDto, UpdateStoreDto } from './stores.dto';
import { UserRole } from '@prisma/client';

@Injectable()
export class StoresService {
    constructor(private readonly storesRepository: StoresRepository) {}

    async create(ownerId: string, data: CreateStoreDto) {
        const doesStoreExist = await this.storesRepository.findBySlug(data.slug);
        if (doesStoreExist) {
            throw new BadRequestException('Store already exists')
        }
        return this.storesRepository.create(ownerId, data)
    }

    async findAll(page?: number, limit?: number) {
        if (!page || !limit) {
            return this.storesRepository.findAll();
        }
        const stores = await this.storesRepository.findAll(page, limit)
        return stores
    }

    async findById(id: string) {
        const store = await this.storesRepository.findById(id)
        if (!store) {
            throw new NotFoundException('Store not found')
        }
        return store;
    }

    async findBySlug(slug: string) {
        const store = await this.storesRepository.findBySlug(slug)
        if (!store) {
            throw new NotFoundException('Store not found')
        }
        return store
    }

    async update(id: string, user: any, data: UpdateStoreDto) {
        const store = await this.storesRepository.findById(id)
        if (!store) {
            throw new NotFoundException('Store not found')
        }
        const userIsOwner = store.ownerId === user.id;
        const isAdmin = user.role === UserRole.ADMIN || user.role === UserRole.SUPER_ADMIN
        if (!userIsOwner && !isAdmin) {
            throw new ForbiddenException('You are not allowed to update this store')
        }
        return this.storesRepository.update(id, data);
    }

    async delete(id: string, user: any) {
        const store = await this.storesRepository.findById(id)
        if (!store) {
            throw new NotFoundException('Store not found')
        }
        const userIsOwner = store.ownerId === user.id;
        const isAdmin = user.role === UserRole.ADMIN || user.role === UserRole.SUPER_ADMIN;
        if (!userIsOwner && !isAdmin) {
            throw new ForbiddenException('You are not allowed to delete this store')
        }
        return this.storesRepository.delete(id)
    }
    
}
