import { ProductStatus } from "generated/prisma/enums";

export class CreateProductDto {
    title: string;
    slug: string;
    description?: string;
    price: number;
    stock: number;
    images: string[];
    status?: ProductStatus;
    categoryId: string;
    storeId: string;
}

export class UpdateProductDto {
    title?: string;
    slug?: string;
    description?: string;
    price?: number;
    stock?: number;
    images?: string[];
    status?: ProductStatus;
}