import type { PokemonListItemData } from "./response";

export interface PokemonListData extends PokemonListItemData {
  /** Numeric Pokémon ID extracted from the PokéAPI resource URL */
  id: number;
  /** Absolute URL to the official front sprite */
  spriteUrl: string;
}
