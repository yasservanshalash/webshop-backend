export class CreateStoreDto {
    name: string
    slug: string
    description?: string
    logo?: string
}

export class UpdateStoreDto {
    name?: string
    slug?: string
    description?: string
    logo?: string
}