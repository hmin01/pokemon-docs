import { create } from "zustand";

interface PokemonStore {
  /** Currently selected Pokémon name, or null if none selected */
  selectedPokemon: string | null;
  /** Set the selected Pokémon by name, or clear selection with null */
  setSelectedPokemon: (name: string | null) => void;
}

export const usePokemonStore = create<PokemonStore>((set) => ({
  selectedPokemon: null,
  setSelectedPokemon: (name) => set({ selectedPokemon: name }),
}));
