import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';

describe('UsersController', () => {
  let controller: UsersController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
    }).compile();

    controller = module.get<UsersController>(UsersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getUsers', () => {
    it('should return an array of users', () => {
      const result = controller.getUsers();
      expect(Array.isArray(result)).toBe(true);
    });

    it('should return exactly 3 users', () => {
      const result = controller.getUsers();
      expect(result).toHaveLength(3);
    });

    it('should return users with correct structure', () => {
      const result = controller.getUsers();

      result.forEach((user) => {
        expect(user).toHaveProperty('id');
        expect(user).toHaveProperty('name');
        expect(user).toHaveProperty('email');
        expect(typeof user.id).toBe('string');
        expect(typeof user.name).toBe('string');
        expect(typeof user.email).toBe('string');
      });
    });

    it('should return the expected users data', () => {
      const result = controller.getUsers();

      const expectedUsers = [
        {
          id: '1',
          name: 'John Doe',
          email: 'john.doe@example.com',
        },
        {
          id: '2',
          name: 'Jane Doe',
          email: 'jane.doe@example.com',
        },
        {
          id: '3',
          name: 'Juan Perez',
          email: 'juan.perez@example.com',
        },
      ];

      expect(result).toEqual(expectedUsers);
    });

    it('should return users with valid email format', () => {
      const result = controller.getUsers();

      result.forEach((user) => {
        expect(user.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
      });
    });

    it('should return users with non-empty names', () => {
      const result = controller.getUsers();

      result.forEach((user) => {
        expect(user.name.trim()).toBeTruthy();
        expect(user.name.length).toBeGreaterThan(0);
      });
    });
  });
});
