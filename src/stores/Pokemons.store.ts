import {defineStore} from 'pinia';
import {ref} from 'vue';
import type {IPokemonCard} from '../types/Pokemon.type';
import {getPokemonCards} from "../apis/PokemonCard.api";

export const usePokemonCardStore = defineStore('pokemonCardStore', () => {

    const pokemonCards = ref<IPokemonCard[]>([]);

    const fetchPokemonCards = async () => {
        pokemonCards.value = await getPokemonCards()
    }

    return {
        pokemonCards,
        fetchPokemonCards
    }
});