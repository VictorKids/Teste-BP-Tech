import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { UserEntity } from './user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { ReservationEntity } from './reservation.entity';

@Injectable()
export class DatabaseService {

   constructor(
    @InjectRepository(UserEntity) private userRepo: Repository<UserEntity>,
    @InjectRepository(ReservationEntity) private reservationRepo: Repository<ReservationEntity>
   ){}

   getAllReservations(){
    return this.reservationRepo.find({
        order: {
            room: 'ASC',
            startTime: 'ASC'
        }
    });
   }

   getFilteredReservations(startTime?: string, room?: number, host?: string){
    const filters: any = {};
    if (startTime !== undefined) filters.startTime = startTime;
    if (room      !== undefined) filters.room      = +room;
    if (host      !== undefined) filters.host      = host;
    return this.reservationRepo.find({
        where: filters,
        order: {
            room: 'ASC',
            startTime: 'ASC'
        }
    });
   }

   getUserReservations(username: string){
    return this.reservationRepo.find({
        where:{
            host: username
        },
        order: {
            room: 'ASC',
            startTime: 'ASC'
        }
    })
   }

   createUser(username:string, password:string){
    const user = this.userRepo.create({username,password});
    return this.userRepo.save(user);
   }

   createReservation(startTime: string, endTime: string, host: string, room: number){
    const reservation = this.reservationRepo.create({startTime, endTime, host, room});
    return this.reservationRepo.save(reservation);
   }

   async updateReservation(id: number, startTime?: string, endTime?: string, room?: number){
    const dataToUpdate: Partial<ReservationEntity> = { id };
    if (startTime !== undefined) dataToUpdate.startTime = startTime;
    if (endTime   !== undefined) dataToUpdate.endTime = endTime;
    if (room      !== undefined) dataToUpdate.room = room;
    const updatedReservation = await this.reservationRepo.preload(dataToUpdate);
    if (!updatedReservation) throw new NotFoundException('Reservation not found');
    return this.reservationRepo.save(updatedReservation);
   }

   deleteReservation(id: number){
    return this.reservationRepo.delete(id);
   }

   find(username: string){
    return this.userRepo.findOneBy({username: username});
   }

   async checkForOverlap(room: number, startTime: string, endTime: string){
    const roomReservations = await this.reservationRepo.find({where: { room: room }});
    if (roomReservations.length === 0) return false;

    const newResStartTime: Date = new Date(startTime);
    const newResEndTime:   Date = new Date(endTime);

    for (const roomReservation of roomReservations){
        let _startTime:    Date = new Date(roomReservation.startTime);
        let _endTime:      Date = new Date(roomReservation.endTime);
        if (
            _startTime < newResStartTime && _endTime > newResStartTime
            ||
            _startTime < newResEndTime   && _endTime > newResEndTime
            ||
            _startTime > newResStartTime && _endTime < newResEndTime
        ){
            return true;
        }
    }
    return false;
   }
}