import { IsNotEmpty, IsString, Matches } from 'class-validator';

export class UserDto {
    @IsString()
    @IsNotEmpty()
    @Matches(/^[a-zA-Z0-9_]+$/, {
    message: 'Invalid username: must contain only letters, numbers and underscore',
    })
    username: string;

    @IsString()
    @IsNotEmpty()
    password: string;
}