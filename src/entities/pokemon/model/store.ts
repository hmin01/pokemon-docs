import { create } from "zustand";

interface PokemonStore {
  selectedPokemon: string | null;
  setSelectedPokemon: (name: string | null) => void;
}

export const usePokemonStore = create<PokemonStore>((set) => ({
  selectedPokemon: null,
  setSelectedPokemon: (name) => set({ selectedPokemon: name }),
}));
