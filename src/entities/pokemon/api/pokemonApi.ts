import { apiClient } from "@/shared/api";
import type { GetPokemonListRes } from "../model/types";

export const getPokemonList = (
  limit = 151,
  offset = 0
): Promise<GetPokemonListRes> =>
  apiClient
    .get<GetPokemonListRes>("/pokemon", { params: { limit, offset } })
    .then((r) => r.data);
