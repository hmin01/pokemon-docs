import { apiClient } from "@/shared/api";

import type { GetPokemonListRes } from "../model";

export const getPokemonList = (limit = 151, offset = 0): Promise<GetPokemonListRes> => {
  return apiClient
    .get<GetPokemonListRes>("/pokemon", { params: { limit, offset } })
    .then(({ data }) => data);
};
