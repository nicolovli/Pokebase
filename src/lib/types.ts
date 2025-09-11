//Pokemon's type - Grass, fire, etc
export type PokeType = {
  slot: number
  type: {
    name: string
    url: string
  }
}

//Pokemon abilities
export type PokeAbilities = {
  ability: {
    name: string
    url: string
  }
  is_hidden: boolean
  slot: number
}

//Pokemon picture
export type PokemonPicture = {
  front_default: string
}

//Pokemon Stat
export type PokeStat = {
  base_stat: number
  effort: number
  stat: {
    name: string
    url: string
  }
}

//The whole pokemon
export type Pokemon = {
  id: number
  name: string
  abilities: PokeAbilities[]
  types: PokeType[]
  cries: {
    latest: string
    legacy: string
  }
  sprites: PokemonPicture
  height: number
  weight: number
  stats: PokeStat[]
}
