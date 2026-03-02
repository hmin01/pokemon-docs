import { apiClient } from "@/shared/api";

import type { GetPokemonListRes } from "../model";

export const getPokemonList = async (limit = 151, offset = 0): Promise<GetPokemonListRes> => {
  const { data } = await apiClient.get<GetPokemonListRes>("/pokemon", {
    params: { limit, offset },
  });
  return data;
};
