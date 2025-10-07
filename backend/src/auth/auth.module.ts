import { Module } from "@nestjs/common";
import { AuthController } from './auth.controller'
import { AuthService } from './auth.service'
import { DatabaseModule } from "src/database/database.module";
import { JwtModule } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";
import { NonLoggedUsersModule } from "src/non_logged_users/nonLoggedUsers.module";
import { LocalStategy } from "./local.strategy";
import { JwtStrategy } from "./jwt.strategy";

@Module({
    imports: [
        DatabaseModule,
        NonLoggedUsersModule,
        PassportModule,
        JwtModule.register({
            secret: '12345',
            signOptions: { expiresIn: '1h'}
        })
    ],
    controllers: [AuthController],
    providers: [AuthService, LocalStategy, JwtStrategy]
})
export class AuthModule{}
