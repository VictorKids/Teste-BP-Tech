import { IsISO8601, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateReservationDto {
    
    @IsNotEmpty()
    @IsISO8601()
    startTime: string;
    
    @IsNotEmpty()
    @IsISO8601()
    endTime: string;

    @IsNotEmpty()
    @IsString()
    host: string;

    @IsNotEmpty()
    @IsNumber()
    room: number;
}

export class UpdateReservationDto {
    
    @IsNotEmpty()
    @IsNumber()
    id: number;

    @IsOptional()
    @IsISO8601()
    startTime?: string;
    
    @IsOptional()
    @IsISO8601()
    endTime?: string;

    @IsNotEmpty()
    @IsString()
    host: string;

    @IsOptional()
    @IsNumber()
    room?: number;
}
