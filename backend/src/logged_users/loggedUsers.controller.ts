import { Body, Controller, Delete, Get, Param, Patch, Query, Post, Logger, UseGuards } from '@nestjs/common';
import { LoggedUsersService } from './loggedUsers.service';
import { CreateReservationDto, UpdateReservationDto } from 'src/dto/reservation.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@Controller('logged')
export class LoggedUsersController{
    logger: Logger;
    constructor(private readonly loggedUsersService: LoggedUsersService) {
        this.logger = new Logger();
    }

    @Get('profile')
    @UseGuards(JwtAuthGuard)
    getUserReservations(@Query('username') username: string){
        this.logger.log('[GET] request received - get user reservations')
        return this.loggedUsersService.getUserReservations(username);
    }

    @Post('create')
    @UseGuards(JwtAuthGuard)
    createReservation(@Body() cDto: CreateReservationDto){
        this.logger.log('[POST] request received - create reservation')
        return this.loggedUsersService.createReservation(cDto);
    }

    @Patch('update')
    @UseGuards(JwtAuthGuard)
    updateReservation(@Body() uDto: UpdateReservationDto){
        this.logger.log('[PATCH] request received - update reservation')
        return this.loggedUsersService.updateReservation(uDto);
    }

    @Delete('delete/:id/:host')
    @UseGuards(JwtAuthGuard)
    deleteReservation(@Param('id') id: string, @Param('host') host: string){
        this.logger.log('[DELETE] request received - delete reservation')
        const numID = Number(id); 
        return this.loggedUsersService.deleteReservation(numID, host);
    }
}
