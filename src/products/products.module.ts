import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { ProductsRepository } from './products.repository';
import { PrismaService } from 'src/prisma/prisma.service';
import { StoresModule } from 'src/stores/stores.module';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports: [StoresModule, PrismaModule],
  controllers: [ProductsController],
  providers: [ProductsService, ProductsRepository, PrismaService],
})
export class ProductsModule {}
