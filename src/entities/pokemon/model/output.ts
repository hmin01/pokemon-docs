export interface PokemonEntryData {
  /** Pokémon species name */
  name: string;
  /** PokéAPI resource URL for this Pokémon */
  url: string;
}

export interface PokemonListData extends PokemonEntryData {
  /** Numeric Pokémon ID extracted from the PokéAPI resource URL */
  id: number;
  /** Absolute URL to the official front sprite */
  spriteUrl: string;
}
