/**
 * [Function] Pokemon ID 추출
 * @description API 리소스 URL 끝 세그먼트에서 포켓몬 ID를 추출한다.
 * @param url API 리소스 URL (예: "https://pokeapi.co/api/v2/pokemon/25/")
 * @returns 포켓몬 고유 ID (숫자)
 * @example
 * getPokemonId("https://pokeapi.co/api/v2/pokemon/25/") // 25
 */
export function getPokemonId(url: string): number {
  return Number(url.split("/").filter(Boolean).pop());
}
