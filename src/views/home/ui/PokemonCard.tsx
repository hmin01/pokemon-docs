import Image from "next/image";
import type { PokemonListData } from "@/entities/pokemon";

interface PokemonCardProps {
  /** Pokémon entry with id, name, and sprite URL */
  pokemon: PokemonListData;
}

export function PokemonCard({ pokemon }: PokemonCardProps) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-2xl bg-white p-3 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md cursor-pointer">
      <Image
        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`}
        alt={pokemon.name}
        width={80}
        height={80}
        className="pixelated"
      />
      <span className="text-xs text-gray-400">#{String(pokemon.id).padStart(3, "0")}</span>
      <span className="text-sm font-semibold capitalize text-gray-800">{pokemon.name}</span>
    </div>
  );
}
