<template>
  <div v-if="cardsChoose">
    <h3>Deck ({{ cardsChoose.length }} cartes)</h3>

    <div class="deck-header">
      <n-input v-model:value="deckName" class="deck-name" placeholder="Nom du deck..." />
      <n-button type="primary" @click="saveDeck">Sauvegarder</n-button>
    </div>

    <n-grid :cols="6" :x-gap="12" :y-gap="12">
      <n-gi v-for="pokemonCard in cardsChoose" :key="pokemonCard.id">
        <PokemonCard :pokemonCard="pokemonCard" @click="removeFromDeck(pokemonCard)" />
      </n-gi>
    </n-grid>
  </div>

  <div class="deck-collection-separator"></div> <n-flex justify="center" style="width: 50%; margin: 30px auto;">
    <n-input v-model:value="searchQuery" clearable placeholder="Rechercher une carte..." />
  </n-flex>

  <n-grid :cols="7" :x-gap="5" :y-gap="5">
    <n-gi v-for="pokemonCard in filteredPokemonCards" :key="pokemonCard.id">
      <PokemonCard :pokemonCard="pokemonCard" @click="addToDeck(pokemonCard)"/>
    </n-gi>
  </n-grid>
</template>

<script lang="ts" setup>
import { computed, onMounted, ref } from 'vue';
import type {IPokemonCard} from '../types/Pokemon.type';
import {useDeckStore} from '../stores/Deck.store';
import { usePokemonCardStore } from '../stores/Pokemons.store';
import { storeToRefs } from 'pinia';
import PokemonCard from '../components/PokemonCard.component.vue';

const deckStore = useDeckStore();
const pokemonCardStore = usePokemonCardStore();
const { pokemonCards } = storeToRefs(pokemonCardStore);
const searchQuery = ref('');

const deckName = ref('');
const cardsChoose = ref<IPokemonCard[]>([]);
 

const filteredPokemonCards = computed(() => {
  return pokemonCards.value.filter(card =>
    card.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

onMounted(async () => {
  await pokemonCardStore.fetchPokemonCards();
});

const addToDeck = (card: IPokemonCard) => {
  cardsChoose.value?.push(card);
 };

 const removeFromDeck = (card: IPokemonCard) => {
  const index = cardsChoose.value.findIndex(currentCard => currentCard.id === card.id);
  if (index !== -1) {
    cardsChoose.value.splice(index, 1); // Supprime uniquement la première occurrence trouvée
  }
};


 const saveDeck = () => {
   if (!deckName.value || !deckName.value.trim()) {
     alert('Il faut avoir un nom de deck avant de le sauvegarder.');
     return;
   }
   if (cardsChoose.value.length === 0) {
     alert('Un deck doit avoir 1 Pokemon au minimum.');
     return;
   } else if (cardsChoose.value.length > 6) {
     alert('Un deck doit avoir 6 Pokemons au maximum.');
     return;
   }
   deckStore.createDeck(
       {
         name: deckName.value,
         cards: cardsChoose.value.map(card => card.id)
       }
   );
   deckName.value = '';
   cardsChoose.value = [];
 };
</script>

<style scoped>
.deck-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 20px 0;
  padding: 12px 20px;
  background-color: #f9f9f9;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
}

.deck-name {
  flex: 1;
  max-width: 350px;
}

.n-button {
  border-radius: 8px;
  padding: 10px 20px;
  font-weight: 600;
}

h3 {
  text-align: center;
  margin-bottom: 16px;
  font-size: 1.6rem;
  color: #333;
}

.deck-collection-separator {
  height: 2px;
  background: linear-gradient(to right, #409EFF, #67C23A);
  border-radius: 50px;
  margin: 40px auto;
  width: 80%;
  opacity: 0.8;
}

.n-grid {
  margin-top: 20px;
}

.n-gi {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.n-gi:hover {
  transform: scale(1.05);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.1);
  cursor: pointer;
}

n-flex {
  margin-top: 30px;
}

.n-input {
  border-radius: 8px;
  padding: 10px;
}

@media (max-width: 768px) {
  .deck-header {
    flex-direction: column;
    gap: 12px;
  }

  .deck-name {
    width: 100%;
  }

  .n-grid {
    grid-template-columns: repeat(2, 1fr) !important;
  }
}

</style>
