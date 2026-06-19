import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-ui-input',
  templateUrl: './ui-input.component.html',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
})
export class UiInputComponent {
  @Input({ required: true })
  control!: FormControl;

  @Input()
  placeholder: string = '';

  @Input()
  type: string = 'text';
}
