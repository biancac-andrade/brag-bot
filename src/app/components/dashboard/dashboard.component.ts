import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { BragService } from '../../services/brag.service';

@Component({
  selector: 'app-dashboard',
  imports: [FormsModule, RouterLink],
  templateUrl: './dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent {
  protected readonly bragService = inject(BragService);
  protected readonly rawPrompt = signal('');

  protected onSubmit(): void {
    const promptValue = this.rawPrompt().trim();
    if (!promptValue || this.bragService.loading()) {
      return;
    }

    this.bragService.generateBrag(promptValue);
    this.rawPrompt.set('');
  }
}
