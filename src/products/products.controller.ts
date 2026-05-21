import { Body, Controller, Get, Patch, Delete, Param, Post, Req, UseGuards, Query } from '@nestjs/common';
import { AuthGuard } from 'src/auth/auth.guard';
import { CreateProductDto, UpdateProductDto } from './products.dto';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
    constructor(private readonly productsService: ProductsService) {}

    @UseGuards(AuthGuard)
    @Post()
    async create(@Req() req: any, @Body() data: CreateProductDto) {
        return this.productsService.create(req.user, data)
    }

    @Get()
    findAll(@Query('page') page?: string, @Query('limit') limit?: string) {
        return this.productsService.findAll(page ? Number(page) : undefined, limit ? Number(limit) : undefined)
    }

    @Get(':id')
    async findById(@Param('id') id: string) {
        return this.productsService.findById(id)
    }

    @UseGuards(AuthGuard)
    @Patch(':id')
    async update(@Param('id') id: string, @Req() req: any, @Body() data: UpdateProductDto) {
        return this.productsService.update(id, req.user, data)
    }

    @UseGuards(AuthGuard)
    @Delete(':id')
    async delete(@Param('id') id: string, @Req() req: any) {
        return this.productsService.delete(id, req.user)
    }
}
