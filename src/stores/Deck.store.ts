import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { IDeck, ICreateDeck } from "../types/Deck.type";
import { deleteDeck, getDecks, postDeck } from "../apis/Deck.api";

export const useDeckStore = defineStore('deckStore', () => {
    const decks = ref<IDeck[]>([]);

    const fetchDecks = async () => {
        decks.value = await getDecks()
    }

    const createDeck = async (createDeck: ICreateDeck) => {
        await postDeck(createDeck);
    }

    const removeDeck = async (deckId: number) => {
        await deleteDeck(deckId);
    }

    return {
        decks,
        fetchDecks,
        createDeck,
        removeDeck
    }
});