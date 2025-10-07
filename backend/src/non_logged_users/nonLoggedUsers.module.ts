import { Module } from '@nestjs/common';
import { NonLoggedUsersController } from './nonLoggedUsers.controller';
import { NonLoggedUsersService } from './nonLoggedUsers.service';
import { DatabaseModule } from 'src/database/database.module';

@Module({
    imports: [DatabaseModule],
    controllers: [NonLoggedUsersController],
    providers: [NonLoggedUsersService],
    exports: [NonLoggedUsersService]
})

export class NonLoggedUsersModule{}