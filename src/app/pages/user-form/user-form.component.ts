import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserService } from '../../core/services/user.service';

import { UiInputComponent } from '../../shared/components/ui-input/ui-input.component';
import { UiButtonComponent } from '../../shared/components/ui-button/ui-button.component';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, UiInputComponent, UiButtonComponent],
  templateUrl: './user-form.component.html',
})
export class UserFormComponent implements OnInit {
  isEdit: boolean = false;
  userId: number = 0;

  form: any;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private userService: UserService,
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
    });
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isEdit = true;

      this.userId = Number(id);

      const user = this.userService.getById(this.userId);

      if (user) {
        this.form.patchValue({
          name: user.name,
          email: user.email,
        });
      }
    }
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();

      return;
    }

    const payload = {
      id: this.isEdit ? this.userId : Date.now(),

      name: this.form.value.name!,
      email: this.form.value.email!,
    };

    if (this.isEdit) {
      this.userService.updateUser(payload);
    } else {
      this.userService.addUser(payload);
    }

    this.router.navigate(['/users']);
  }
}
