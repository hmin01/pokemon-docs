import { apiClient } from "@/shared/api";
import type { PokemonListResponse } from "../model/types";

export const getPokemonList = (
  limit = 151,
  offset = 0
): Promise<PokemonListResponse> =>
  apiClient
    .get<PokemonListResponse>("/pokemon", { params: { limit, offset } })
    .then((r) => r.data);
