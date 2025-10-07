import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { UpdateReservationDto } from '../dto/reservation.dto';

@Injectable()
export class LoggedUsersService{
    constructor (private readonly database: DatabaseService) {}

    async getUserReservations(username: string){
        return this.database.getUserReservations(username);
    }

    async createReservation(reservation){
        const now:        Date = new Date();
        const _startTime: Date = new Date(reservation.startTime);
        const _endTime:   Date = new Date(reservation.endTime);

        if (_startTime < now){
            throw new BadRequestException("Invalid reservation time. Not possible to get a reservation in the past.");
        }
        if (_startTime > _endTime){
            throw new BadRequestException("Invalid reservation time. Unmatched start and finish time.");        
        }
        if ((_endTime.getTime() - _startTime.getTime())/ (1000 * 60 * 60) < 1.0){
            throw new BadRequestException("Invalid reservation time. Reservations must have at least 1 hour.");        
        }
        
        const overlap = await this.database.checkForOverlap(reservation.room, reservation.startTime, reservation.endTime);
        if (overlap) throw new BadRequestException('Invalid reservation time. There already has a reservation for this time.');
        return this.database.createReservation(
            reservation.startTime,
            reservation.endTime,
            reservation.host,
            reservation.room
        );
    }

    async updateReservation(reservation: UpdateReservationDto){
        const toBeUpdated = await this.database.find(reservation.host);
        if (!toBeUpdated) throw new NotFoundException('Reservation not found');
        return this.database.updateReservation(
            reservation.id, 
            reservation.startTime, 
            reservation.endTime, 
            reservation.room
        );       
    }

    async deleteReservation(id: number, host: string){
        const toBeDel = await this.database.find(host);
        if (!toBeDel) throw new NotFoundException('Reservation not found');
        return this.database.deleteReservation(id);
    }   
}