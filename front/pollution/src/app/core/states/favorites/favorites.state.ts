import { Injectable } from '@angular/core';
import { Action, Selector, State, StateContext } from '@ngxs/store';
import { Pollution } from '../../../models/pollution.model';
import { AddFavorite, ClearFavorites, RemoveFavorite, ToggleFavorite } from './favorites.actions';

export interface FavoritesStateModel {
  items: Pollution[];
}

type Ctx = StateContext<FavoritesStateModel>;

/**
 * Pinned pollutions. Saved in localStorage under the "favorites" key by the storage
 * plugin (app.config.ts), so they are restored after a reload.
 * Every handler builds a new array: the state is never mutated.
 */
@State<FavoritesStateModel>({ name: 'favorites', defaults: { items: [] } })
@Injectable()
export class FavoritesState {
  @Selector()
  static favorites(state: FavoritesStateModel): Pollution[] {
    return state.items;
  }

  @Selector()
  static countFavorites(state: FavoritesStateModel): number {
    return state.items.length;
  }

  /** Ids of the favorites, to know in O(1) whether a pollution is pinned (toggle buttons). */
  @Selector()
  static favoriteIds(state: FavoritesStateModel): Set<number> {
    return new Set(state.items.map((p) => p.id));
  }

  @Action(AddFavorite)
  add(ctx: Ctx, { pollution }: AddFavorite): void {
    const { items } = ctx.getState();
    if (!items.some((p) => p.id === pollution.id)) {
      ctx.patchState({ items: [...items, pollution] });
    }
  }

  @Action(RemoveFavorite)
  remove(ctx: Ctx, { pollutionId }: RemoveFavorite): void {
    // The id may come as a string (e.g. from a route parameter): compare as strings.
    ctx.patchState({
      items: ctx.getState().items.filter((p) => String(p.id) !== String(pollutionId)),
    });
  }

  @Action(ClearFavorites)
  clear(ctx: Ctx): void {
    ctx.patchState({ items: [] });
  }

  @Action(ToggleFavorite)
  toggle(ctx: Ctx, { pollution }: ToggleFavorite) {
    const isFavorite = ctx.getState().items.some((p) => p.id === pollution.id);
    return ctx.dispatch(isFavorite ? new RemoveFavorite(pollution.id) : new AddFavorite(pollution));
  }
}
