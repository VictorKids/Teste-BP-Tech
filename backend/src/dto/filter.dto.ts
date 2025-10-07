import { IsISO8601, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class FilterDto {

    @IsNotEmpty()
    @IsISO8601()
    startTime?: string;
    
    @IsNotEmpty()
    @IsString()
    host?: string;

    @IsNotEmpty()
    @IsNumber()
    room?: number;
}
