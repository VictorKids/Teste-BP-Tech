import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { DatabaseService } from 'src/database/database.service';
import { UserDto } from 'src/dto/user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService{
    constructor (
        private readonly database: DatabaseService,
        private jwtService: JwtService,
    ) {}

    async validateUser(dto: UserDto){
        const findUser = await this.database.find(dto.username);
        if(bcrypt.compare(findUser.password, dto.password)){
            const {password, ...user} = findUser;
            return this.jwtService.sign(user);
        }
        throw new UnauthorizedException("Incorrect username or password.")
    }
}