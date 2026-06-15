import { Module } from '@nestjs/common';
import { StoresController } from './stores.controller';
import { StoresService } from './stores.service';
import { StoresRepository } from './stores.repository';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  controllers: [StoresController],
  providers: [StoresService, StoresRepository, PrismaService],
  exports: [StoresService]
})
export class StoresModule {}
