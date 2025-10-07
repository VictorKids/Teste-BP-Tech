import { Controller, Post, Logger, Req, UseGuards } from '@nestjs/common';
import { Request } from 'express';
import { AuthService } from './auth.service';
import { LocalGuard } from './local.guard';

@Controller('auth')
export class AuthController{
    logger: Logger;
    constructor(private authService: AuthService) {
        this.logger = new Logger();
    }

    @Post('login')
    @UseGuards(LocalGuard)
    login(@Req() req: Request){
        this.logger.log('[POST] request received - login')
        return req.user;
    }
}