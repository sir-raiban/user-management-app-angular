import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-ui-button',
  templateUrl: './ui-button.component.html',
  standalone: true,
  imports: [CommonModule, RouterModule],
})
export class UiButtonComponent {
  @Input()
  label: string | any = '';

  @Input()
  type: 'button' | 'submit' | 'reset' = 'button';

  @Input()
  routerLink?: string | any[] | null = null;

  @Input()
  variant: 'primary' | 'success' | 'danger' | 'warning' | 'secondary' = 'primary';

  @Output()
  click = new EventEmitter<void>();
}
