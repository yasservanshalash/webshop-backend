import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from 'src/auth/auth.guard';
import { CreateStoreDto, UpdateStoreDto } from './stores.dto';
import { StoresService } from './stores.service';

@Controller('stores')
export class StoresController {
    constructor(private readonly storesService: StoresService) {}

    @UseGuards(AuthGuard)
    @Post()
    async create(@Req() req: any, @Body() data: CreateStoreDto) {
        const userId = req.user.id
        return this.storesService.create(userId, data)
    }

    @Get()
    async findAll(@Query('page') page?: string, @Query('limit') limit?: string) {
        return this.storesService.findAll(page ? Number(page) : undefined, limit ? Number(limit) : undefined)
    }

    @Get(':id')
    async findById(@Param('id') id: string) {
        return this.storesService.findById(id)
    }

    @Get(':slug')
    async findBySlug(@Param('slug') slug: string) {
        return this.storesService.findBySlug(slug)
    }

    @UseGuards(AuthGuard)
    @Patch(':id')
    update(@Param('id') id: string, @Req() req: any, @Body() data: UpdateStoreDto) {
        return this.storesService.update(id, req.user, data)
    }

    @UseGuards(AuthGuard)
    @Delete(':id')
    delete(@Param('id') id: string, @Req() req: any) {
        return this.storesService.delete(id, req.user)
    }
}
