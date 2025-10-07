import { Test, TestingModule } from '@nestjs/testing';
import { NonLoggedUsersService } from './nonLoggedUsers.service';
import { DatabaseService } from '../database/database.service';
import * as bcrypt from 'bcrypt';
import { FilterDto } from '../dto/filter.dto';
import { UserDto } from '../dto/user.dto';

jest.mock('bcrypt');

describe('NonLoggedUsersService', () => {
  let service: NonLoggedUsersService;
  let mockDatabase: Partial<DatabaseService>;

  beforeEach(async () => {
    mockDatabase = {
      getAllReservations:      jest.fn(),
      getFilteredReservations: jest.fn(),
      createUser:              jest.fn()
    };
    const module: TestingModule = await Test.createTestingModule({
      providers: [ NonLoggedUsersService, { provide: DatabaseService, useValue: mockDatabase }]
    }).compile();
    service = module.get<NonLoggedUsersService>(NonLoggedUsersService);
  });

  afterEach(() => jest.clearAllMocks());

  test('Must return all reservations', async () => {
    const mockReservations = [{ id: 1 }, { id: 2 }];
    (mockDatabase.getAllReservations as jest.Mock).mockResolvedValue(mockReservations);
    const result = await service.getAllReservations();

    expect(mockDatabase.getAllReservations).toHaveBeenCalled();
    expect(result).toEqual(mockReservations);
  });

  test('Must return all reservations according to a filter', async () => {
    const filter: FilterDto = {
      startTime: '2025-10-10T10:00:00',
      room: 1,
      host: 'ana'
    };
    const mockFiltered = [{ id: 3 }];
    (mockDatabase.getFilteredReservations as jest.Mock).mockResolvedValue(mockFiltered);
    const result = await service.getFilteredReservations(filter);
    expect(mockDatabase.getFilteredReservations).toHaveBeenCalledWith(
      filter.startTime,
      filter.room,
      filter.host
    );

    expect(result).toEqual(mockFiltered);
  });

  test('Must create a new user', async () => {
    const user: UserDto = { username: 'fulano', password: '12345' };
    const mockHashed = 'hashed_password';
    const mockCreatedUser = { id: 1, username: 'fulano' };
    (bcrypt.hash as jest.Mock).mockResolvedValue(mockHashed);
    (mockDatabase.createUser as jest.Mock).mockResolvedValue(mockCreatedUser);
    const result = await service.createUser(user);

    expect(bcrypt.hash).toHaveBeenCalledWith(user.password, 12);
    expect(mockDatabase.createUser).toHaveBeenCalledWith(user.username, mockHashed);
    expect(result).toEqual(mockCreatedUser);
  });
});
