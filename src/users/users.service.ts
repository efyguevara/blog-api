import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from './user.model';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  private users: User[] = [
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

  findAll() {
    return this.users;
  }

  getUserById(id: string) {
    const userIndex = this.findOne(id);
    const user = this.users[userIndex];
    return user;
  }

  create(body: CreateUserDto) {
    const existingUser = this.users.find((user) => user.email === body.email);
    if (existingUser) {
      throw new NotFoundException('El email ya está registrado');
    }

    const newUser: User = {
      ...body,
      id: new Date().getTime().toString(),
    };
    this.users.push(newUser);

    return {
      message: 'User created successfully',
      user: newUser,
    };
  }

  update(id: string, body: UpdateUserDto) {
    const userIndex = this.findOne(id);

    const user = this.users[userIndex];
    const updatedUser = {
      ...user,
      ...body,
    };

    this.users[userIndex] = updatedUser;

    return {
      message: 'User updated successfully',
      user: updatedUser,
    };
  }

  delete(id: string) {
    const userIndex = this.findOne(id);

    this.users.splice(userIndex, 1);
    return {
      message: 'User deleted successfully',
    };
  }

  private findOne(id: string) {
    const userIndex = this.users.findIndex((user) => user.id === id);

    if (userIndex === -1) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return userIndex;
  }
}
