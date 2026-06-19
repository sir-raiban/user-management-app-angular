import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';

import { UserService } from '../../core/services/user.service';
import { User } from '../../models/user.model';
import { UiButtonComponent } from '../../shared/components/ui-button/ui-button.component';
import { UiInputComponent } from '../../shared/components/ui-input/ui-input.component';
import { UiPaginationComponent } from '../../shared/components/ui-pagination/ui-pagination.component';
import { UiEmptyStateComponent } from '../../shared/components/ui-empty-state/ui-empty-state.component';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    UiButtonComponent,
    UiInputComponent,
    UiPaginationComponent,
    UiEmptyStateComponent,
  ],
  templateUrl: './user-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserListComponent implements OnInit {
  trackById(user: User) {
    return user.id;
  }

  users: User[] = [];
  filteredUsers: User[] = [];

  searchControl = new FormControl('');

  page: number = 1;
  pageSize: number = 5;
  paginatedUsers: User[] = [];

  constructor(
    private userService: UserService,
    private cdr: ChangeDetectorRef,
  ) {}

  get isEmpty(): boolean {
    return this.paginatedUsers.length === 0;
  }

  ngOnInit() {
    this.userService.getUsers().subscribe((users) => {
      this.users = users;
      this.filteredUsers = users;
      this.updatePagination();
    });

    this.searchControl.valueChanges
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe((keyword) => {
        const searchText = keyword?.toLowerCase() ?? '';

        this.filteredUsers = this.users.filter((user) => {
          return (
            user.name.toLowerCase().includes(searchText) ||
            user.email.toLowerCase().includes(searchText)
          );
        });

        this.page = 1;

        this.updatePagination();

        this.cdr.detectChanges();
      });
  }

  onPageChange(page: number) {
    this.page = page;

    this.updatePagination();
  }

  updatePagination() {
    const start = (this.page - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.paginatedUsers = this.filteredUsers.slice(start, end);
  }

  delete(id: number) {
    const confirmDelete = confirm('Delete user?');

    if (confirmDelete) {
      this.userService.deleteUser(id);
    }

    this.updatePagination();
  }
}
