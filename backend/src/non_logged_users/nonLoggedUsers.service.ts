import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { FilterDto } from '../dto/filter.dto';
import { UserDto } from '../dto/user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class NonLoggedUsersService{
    private readonly saltRounds = 12;
    constructor (private readonly database: DatabaseService) {}

    async getAllReservations(){
        return this.database.getAllReservations();
    }

    async getFilteredReservations(filter: FilterDto){
        return this.database.getFilteredReservations(filter.startTime, filter.room, filter.host);        
    }
    
    async createUser(dto: UserDto){
        const hashedPasswod = await bcrypt.hash(dto.password, this.saltRounds);
        return this.database.createUser(dto.username, hashedPasswod);
    }
}