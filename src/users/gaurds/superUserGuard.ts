import { UserRole } from "generated/prisma/enums";
import { UsersService } from "../users.service";
import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";

@Injectable()
export class SuperUserGuard implements CanActivate {
    constructor(private readonly usersService: UsersService) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();
        const user = request.user;
        return user.role === UserRole.SUPER_ADMIN;
    }
}