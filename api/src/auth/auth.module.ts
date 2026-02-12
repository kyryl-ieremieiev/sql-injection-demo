import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
    imports: [],
    controllers: [AuthController],
    providers: [PrismaService],
})
export class AuthModule {}
