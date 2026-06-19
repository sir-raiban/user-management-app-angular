import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-ui-empty-state',
  standalone: true,
  templateUrl: './ui-empty-state.component.html',
})
export class UiEmptyStateComponent {
  @Input()
  icon = '📭';

  @Input()
  title = 'Tidak ada data';

  @Input()
  description = '';
}
