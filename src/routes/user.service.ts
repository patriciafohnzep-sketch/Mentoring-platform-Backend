import { Injectable } from '@nestjs/common';
import { CreateUserDto } from '../models/create-user.dto';
import { User } from '../models/user.entity';

@Injectable()
export class UserService {
  private users: User[] = [];

  findAll(): User[] {
    return this.users;
  }

  findOne(id: string): User | undefined {
    return this.users.find((user) => user.id === id);
  }

  create(createUserDto: CreateUserDto): User {
    const user: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: createUserDto.name,
      email: createUserDto.email,
      phone: createUserDto.phone,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.push(user);
    return user;
  }

  update(id: string, updateUserDto: Partial<CreateUserDto>): User | undefined {
    const user = this.findOne(id);
    if (!user) return undefined;

    Object.assign(user, updateUserDto, { updatedAt: new Date() });
    return user;
  }

  remove(id: string): boolean {
    const index = this.users.findIndex((user) => user.id === id);
    if (index === -1) return false;
    this.users.splice(index, 1);
    return true;
  }
}
