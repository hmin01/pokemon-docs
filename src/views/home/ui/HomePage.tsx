import { getPokemonList } from "@/entities/pokemon";
import { getPokemonId } from "@/shared/lib";

import { PokemonCard } from "./PokemonCard";

export async function HomePage() {
  // 데이터 조회
  const data = await getPokemonList(151);

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-red-500 px-6 py-4 shadow-md">
        <h1 className="text-2xl font-bold tracking-tight text-white">Pokédex</h1>
        <p className="text-sm text-red-100">Generation I — 151 Pokémon</p>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6">
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-8">
          {data.results.map(({ name, url }) => {
            const id = getPokemonId(url);
            return <PokemonCard key={id} id={id} name={name} url={url} />;
          })}
        </div>
      </main>
    </div>
  );
}
