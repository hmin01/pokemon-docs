import Image from "next/image";

import type { PokemonEntryData } from "@/entities/pokemon";

interface PokemonCardProps extends PokemonEntryData {
  /** Pokemon ID */
  id: number;
}

export function PokemonCard({ id, name }: PokemonCardProps) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-2xl bg-white p-3 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md cursor-pointer">
      <Image
        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
        alt={name}
        width={80}
        height={80}
        className="pixelated"
      />
      <span className="text-xs text-gray-400">#{String(id).padStart(3, "0")}</span>
      <span className="text-sm font-semibold capitalize text-gray-800">{name}</span>
    </div>
  );
}
