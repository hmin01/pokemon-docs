import { getPokemonList, type PokemonListEntryData } from "@/entities/pokemon";
import { PokemonCard } from "./PokemonCard";

function getPokemonId(url: string): number {
  return Number(url.split("/").filter(Boolean).pop());
}

export async function HomePage() {
  const data = await getPokemonList(151);

  const pokemonList: PokemonListEntryData[] = data.results.map((p) => {
    const id = getPokemonId(p.url);
    return {
      ...p,
      id,
      spriteUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
    };
  });

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-red-500 px-6 py-4 shadow-md">
        <h1 className="text-2xl font-bold tracking-tight text-white">
          Pokédex
        </h1>
        <p className="text-sm text-red-100">Generation I — 151 Pokémon</p>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6">
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-8">
          {pokemonList.map((pokemon) => (
            <PokemonCard key={pokemon.id} pokemon={pokemon} />
          ))}
        </div>
      </main>
    </div>
  );
}
