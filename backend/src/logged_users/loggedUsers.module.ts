import { Module } from '@nestjs/common';
import { LoggedUsersController } from './loggedUsers.controller';
import { LoggedUsersService } from './loggedUsers.service';
import { DatabaseModule } from 'src/database/database.module';

@Module({
    imports: [DatabaseModule],
    controllers: [LoggedUsersController],
    providers: [LoggedUsersService]
})

export class LoggedUsersModule{}