import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Store } from '@ngxs/store';
import { FavoritesState } from './core/states/favorites/favorites.state';
import { AuthService } from './services/auth.service';
import { ToastService } from './services/toast.service';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly auth = inject(AuthService);
  protected readonly toast = inject(ToastService);
  protected readonly favoritesCount = inject(Store).selectSignal(FavoritesState.countFavorites);
  private readonly router = inject(Router);

  protected logout(): void {
    this.auth.logout();
    // Leave the current page, which may be reserved to logged-in users.
    this.router.navigateByUrl('/pollutions');
  }
}
