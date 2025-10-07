import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class ReservationEntity {
    @PrimaryGeneratedColumn()
    id: number

    @Column({type: 'text'})
    startTime: string

    @Column({type: 'text'})
    endTime: string

    @Column({type: 'text'})
    host: string

    @Column({type: 'integer'})
    room: number
}