import { Controller, Post, Body, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Controller('auth')
export class AuthController {
    constructor(private prisma: PrismaService) {}

    @Post('login')
    async login(@Body() body) {
        const { username, password } = body;

        const sql = `
            SELECT * FROM User 
            WHERE email = '${username}'
            AND password = '${password}'
        `;

        const result = await this.prisma.$queryRawUnsafe(sql);

        if (result) {
            return { user: result, message: 'Login successful (injected!)' };
        }

        return { message: 'Invalid credentials' };
    }

    @Post('secure')
    async secure(@Body() body) {

    }
}