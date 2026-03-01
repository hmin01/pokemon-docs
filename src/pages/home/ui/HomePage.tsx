"use client";

import { useQuery } from "@tanstack/react-query";
import { getPokemonList, PokemonCard } from "@/entities/pokemon";
import type { PokemonListEntry } from "@/entities/pokemon";

function getPokemonId(url: string): number {
  return Number(url.split("/").filter(Boolean).pop());
}

export function HomePage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["pokemon-list"],
    queryFn: () => getPokemonList(151),
  });

  const pokemonList: PokemonListEntry[] =
    data?.results.map((p) => {
      const id = getPokemonId(p.url);
      return {
        ...p,
        id,
        spriteUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
      };
    }) ?? [];

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-red-500 px-6 py-4 shadow-md">
        <h1 className="text-2xl font-bold tracking-tight text-white">
          Pokédex
        </h1>
        <p className="text-sm text-red-100">Generation I — 151 Pokémon</p>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6">
        {isLoading && (
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-8">
            {Array.from({ length: 24 }).map((_, i) => (
              <div
                key={i}
                className="h-32 animate-pulse rounded-2xl bg-white"
              />
            ))}
          </div>
        )}

        {isError && (
          <div className="rounded-xl bg-red-50 p-6 text-center text-red-500">
            Failed to load Pokémon. Please try again.
          </div>
        )}

        {!isLoading && !isError && (
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-8">
            {pokemonList.map((pokemon) => (
              <PokemonCard key={pokemon.name} pokemon={pokemon} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
