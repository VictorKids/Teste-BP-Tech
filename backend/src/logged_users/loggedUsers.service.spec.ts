import { Test, TestingModule } from '@nestjs/testing';
import { LoggedUsersService } from './loggedUsers.service';
import { DatabaseService } from '../database/database.service';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { CreateReservationDto, UpdateReservationDto } from '../dto/reservation.dto';

describe('LoggedUsersService', () => {
  let service: LoggedUsersService;
  let mockDatabase: Partial<Record<keyof DatabaseService, jest.Mock>>;

  beforeEach(async () => {
    mockDatabase = {
      getUserReservations: jest.fn(),
      createReservation:   jest.fn(),
      checkForOverlap:     jest.fn(),
      updateReservation:   jest.fn(),
      deleteReservation:   jest.fn(),
      find:                jest.fn()
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [LoggedUsersService,{ provide: DatabaseService, useValue: mockDatabase }]
    }).compile();

    service = module.get<LoggedUsersService>(LoggedUsersService);
  });

  afterEach(() => jest.clearAllMocks());

  test('Must return user reservations', async () => {
    const username = 'fulano';
    const mockResult = [{ id: 1 }];
    mockDatabase.getUserReservations!.mockResolvedValue(mockResult);
    const result = await service.getUserReservations(username);

    expect(mockDatabase.getUserReservations).toHaveBeenCalledWith(username);
    expect(result).toEqual(mockResult);
  });

  test('Must throw error if trying to get a reservation in the past', async () => {
    const now = new Date();
    const pastTime = new Date(now.getTime() - 60 * 60 * 1000).toISOString();
    const reservation: CreateReservationDto = {
      startTime: pastTime,
      endTime: new Date(now.getTime() + 60 * 60 * 1000).toISOString(),
      room: 101,
      host: 'fulano'
    };

    await expect(service.createReservation(reservation)).rejects.toThrow(BadRequestException);
  });

  test('Must throw error if startTime is after endTime', async () => {
    const now = new Date();
    const reservation: CreateReservationDto = {
      startTime: new Date(now.getTime() + 2 * 60 * 60 * 1000).toISOString(),
      endTime:   new Date(now.getTime() + 1 * 60 * 60 * 1000).toISOString(),
      room: 101,
      host: 'fulano'
    };
    mockDatabase.checkForOverlap!.mockResolvedValue(false);

    await expect(service.createReservation(reservation)).rejects.toThrow(BadRequestException);
  });

  test('Must throw error if reservation has less than 1 hour', async () => {
    const now   = new Date();
    const start = new Date(now.getTime() + 60 * 60 * 1000);
    const end   = new Date(start.getTime() + 30 * 60 * 1000);
    const reservation: CreateReservationDto = {
      startTime: start.toISOString(),
      endTime: end.toISOString(),
      room: 101,
      host: 'fulano'
    };
    mockDatabase.checkForOverlap!.mockResolvedValue(false);

    await expect(service.createReservation(reservation)).rejects.toThrow(BadRequestException);
  });

  test('Must throw error if there is a time overlap', async () => {
    const now = new Date();
    const reservation: CreateReservationDto = {
      startTime: new Date(now.getTime() + 60 * 60 * 1000).toISOString(),
      endTime:   new Date(now.getTime() + 2 * 60 * 60 * 1000).toISOString(),
      room: 101,
      host: 'fulano'
    };
    mockDatabase.checkForOverlap!.mockResolvedValue(true);

    await expect(service.createReservation(reservation)).rejects.toThrow(BadRequestException);
  });

  test('Must create a valid reservation', async () => {
    const now = new Date();
    const reservation: CreateReservationDto = {
      startTime: new Date(now.getTime() + 60 * 60 * 1000).toISOString(),
      endTime:   new Date(now.getTime() + 2 * 60 * 60 * 1000).toISOString(),
      room: 101,
      host: 'fulano'
    };
    const mockResult = { id: 1 };
    mockDatabase.checkForOverlap!.mockResolvedValue(false);
    mockDatabase.createReservation!.mockResolvedValue(mockResult);
    const result = await service.createReservation(reservation);

    expect(result).toEqual(mockResult);
    expect(mockDatabase.createReservation).toHaveBeenCalledWith(
      reservation.startTime,
      reservation.endTime,
      reservation.host,
      reservation.room
    );
  });

  test('Must throw error if reservation was not found on update', async () => {
    const dto: UpdateReservationDto = {
      id: 1,
      host: 'fulano',
      startTime: '2025-10-10T10:00:00Z',
      endTime: '2025-10-10T11:00:00Z',
      room: 101
    };
    mockDatabase.find!.mockResolvedValue(null);

    await expect(service.updateReservation(dto)).rejects.toThrow(NotFoundException);
  });

  test('Must update the current reservation', async () => {
    const dto: UpdateReservationDto = {
      id: 1,
      host: 'fulano',
      startTime: '2025-10-10T10:00:00Z',
      endTime: '2025-10-10T11:00:00Z',
      room: 101
    };
    const mockUpdated = { ...dto };
    mockDatabase.find!.mockResolvedValue(true);
    mockDatabase.updateReservation!.mockResolvedValue(mockUpdated);
    const result = await service.updateReservation(dto);

    expect(result).toEqual(mockUpdated);
    expect(mockDatabase.updateReservation).toHaveBeenCalledWith(
      dto.id,
      dto.startTime,
      dto.endTime,
      dto.room
    );
  });

  test('Must throw error if reservation was not found on delete', async () => {
    mockDatabase.find!.mockResolvedValue(null);

    await expect(service.deleteReservation(1, "fulano")).rejects.toThrow(NotFoundException);
  });

  test('Must delete reservation', async () => {
    mockDatabase.find!.mockResolvedValue(true);
    mockDatabase.deleteReservation!.mockResolvedValue(true);
    const result = await service.deleteReservation(1, "fulano");
    
    expect(result).toEqual(true);
    expect(mockDatabase.deleteReservation).toHaveBeenCalledWith(1);
  });
});