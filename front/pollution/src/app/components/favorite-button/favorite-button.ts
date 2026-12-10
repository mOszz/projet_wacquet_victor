import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Store } from '@ngxs/store';
import { ToggleFavorite } from '../../core/states/favorites/favorites.actions';
import { FavoritesState } from '../../core/states/favorites/favorites.state';
import { Pollution } from '../../models/pollution.model';
import { ToastService } from '../../services/toast.service';

/** Star button adding / removing a pollution from the favorites. */
@Component({
  selector: 'app-favorite-button',
  templateUrl: './favorite-button.html',
  styleUrl: './favorite-button.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FavoriteButton {
  private readonly store = inject(Store);
  private readonly toast = inject(ToastService);

  readonly pollution = input.required<Pollution>();

  private readonly favoriteIds = this.store.selectSignal(FavoritesState.favoriteIds);
  protected readonly isFavorite = computed(() => this.favoriteIds().has(this.pollution().id));

  protected toggle(): void {
    const { titre } = this.pollution();
    const message = this.isFavorite()
      ? `« ${titre} » retiré des favoris`
      : `« ${titre} » ajouté aux favoris`;
    this.store.dispatch(new ToggleFavorite(this.pollution()));
    this.toast.show(message);
  }
}
