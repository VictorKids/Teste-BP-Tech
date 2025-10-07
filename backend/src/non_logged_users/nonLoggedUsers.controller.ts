import { Body, Controller, Get, Post, Logger, Query } from '@nestjs/common';
import { NonLoggedUsersService } from './nonLoggedUsers.service';
import { UserDto } from 'src/dto/user.dto';

@Controller('unlogged')
export class NonLoggedUsersController{
    logger: Logger;
    constructor(private readonly nonLoggedUsersService: NonLoggedUsersService) {
        this.logger = new Logger();
    }

    @Get('all')
    getAllReservations(){
        this.logger.log('[GET] request received - get all reservations')
        return this.nonLoggedUsersService.getAllReservations();
    }

    @Get('filtered')
    getFilteredReservations(@Query() filters: {date?: string, room?: number, user?: string}){
        this.logger.log('[GET] request received - get filtered reservations')
        return this.nonLoggedUsersService.getFilteredReservations(filters);
    }

    @Post()
    createUser(@Body() dto: UserDto){
        this.logger.log('[POST] request received - create user')
        return this.nonLoggedUsersService.createUser(dto);
    }
}
