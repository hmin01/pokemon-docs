import type { PokemonEntryData } from "./output";

export interface GetPokemonListRes {
  /** Total number of Pokémon available in the API */
  count: number;
  /** URL to the next page, or null if on the last page */
  next: string | null;
  /** URL to the previous page, or null if on the first page */
  previous: string | null;
  /** Pokémon entries for the current page */
  results: PokemonEntryData[];
}
