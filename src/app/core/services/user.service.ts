import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { User } from '../../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private users = new BehaviorSubject<User[]>([
    {
      id: 1,
      name: 'Arbain Akbar',
      email: 'arbain.akbar@mail.com',
    },
    {
      id: 2,
      name: 'Rizki Akbar',
      email: 'rizki.akbar@mail.com',
    },
    {
      id: 3,
      name: 'Yona Celina',
      email: 'yona.celina@mail.com',
    },
    {
      id: 4,
      name: 'El Fatih',
      email: 'el.fatih@mail.com',
    },
    {
      id: 5,
      name: 'Andreas Felix',
      email: 'andreas.felix@mail.com',
    },
    {
      id: 6,
      name: 'Nafiz Budi',
      email: 'nafiz.budi@mail.com',
    },
  ]);

  users$ = this.users.asObservable();

  getUsers() {
    return this.users$;
  }

  addUser(user: User) {
    const current = this.users.value;

    this.users.next([...current, user]);
  }

  updateUser(user: User) {
    const updated = this.users.value.map((item) => {
      return item.id === user.id ? user : item;
    });

    this.users.next(updated);
  }

  deleteUser(id: number) {
    const filtered = this.users.value.filter((user) => user.id !== id);

    this.users.next(filtered);
  }

  getById(id: number) {
    return this.users.value.find((user) => user.id === id);
  }
}
