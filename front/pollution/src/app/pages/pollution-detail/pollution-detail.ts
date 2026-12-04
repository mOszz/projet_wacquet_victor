import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { Store } from '@ngxs/store';
import { FavoriteButton } from '../../components/favorite-button/favorite-button';
import { RemoveFavorite } from '../../core/states/favorites/favorites.actions';
import { PollutionRecap } from '../../components/pollution-recap/pollution-recap';
import { Pollution } from '../../models/pollution.model';
import { AuthService } from '../../services/auth.service';
import { PollutionService } from '../../services/pollution.service';

@Component({
  selector: 'app-pollution-detail',
  imports: [PollutionRecap, RouterLink, FavoriteButton],
  templateUrl: './pollution-detail.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PollutionDetail {
  private readonly pollutionService = inject(PollutionService);
  private readonly router = inject(Router);
  private readonly store = inject(Store);

  /** Editing and deleting are reserved to logged-in users. */
  protected readonly isLoggedIn = inject(AuthService).isLoggedIn;

  /** `:id` route parameter (bound by withComponentInputBinding). */
  readonly id = input.required<string>();

  // Reloads automatically when the id changes (e.g. navigating between details).
  protected readonly pollution = rxResource({
    params: () => Number(this.id()),
    stream: ({ params: id }) => this.pollutionService.getById(id),
  });

  protected readonly deleting = signal(false);
  protected readonly deleteError = signal<string | null>(null);

  protected remove(pollution: Pollution): void {
    if (this.deleting() || !confirm(`Supprimer « ${pollution.titre} » ?`)) {
      return;
    }
    this.deleting.set(true);
    this.deleteError.set(null);

    this.pollutionService.delete(pollution.id).subscribe({
      next: () => {
        // A deleted pollution must not stay in the favorites.
        this.store.dispatch(new RemoveFavorite(pollution.id));
        this.router.navigate(['/pollutions']);
      },
      error: () => {
        this.deleteError.set('La suppression a échoué, réessayez.');
        this.deleting.set(false);
      },
    });
  }
}
