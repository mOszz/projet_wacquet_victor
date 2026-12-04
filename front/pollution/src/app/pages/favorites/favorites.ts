import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Store } from '@ngxs/store';
import { FavoriteButton } from '../../components/favorite-button/favorite-button';
import { ClearFavorites } from '../../core/states/favorites/favorites.actions';
import { FavoritesState } from '../../core/states/favorites/favorites.state';
import { POLLUTION_TYPE_TAGS } from '../../models/pollution.model';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-favorites',
  imports: [DatePipe, RouterLink, FavoriteButton],
  templateUrl: './favorites.html',
  styleUrl: './favorites.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Favorites {
  private readonly store = inject(Store);
  private readonly toast = inject(ToastService);

  protected readonly favorites = this.store.selectSignal(FavoritesState.favorites);
  protected readonly typeTags = POLLUTION_TYPE_TAGS;

  protected clearAll(): void {
    if (confirm('Vider tous vos favoris ?')) {
      this.store.dispatch(new ClearFavorites());
      this.toast.show('Favoris vidés');
    }
  }
}
