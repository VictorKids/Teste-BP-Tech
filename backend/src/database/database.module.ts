import { Module } from '@nestjs/common';
import { DatabaseService } from './database.service';
import { TypeOrmModule } from "@nestjs/typeorm";
import { UserEntity  } from 'src/database/user.entity'
import { ReservationEntity } from './reservation.entity';

@Module({
  imports: [TypeOrmModule.forFeature([UserEntity, ReservationEntity])],
  providers: [DatabaseService],
  exports: [DatabaseService],
})
export class DatabaseModule {}