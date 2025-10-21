<template>
  <div class="deck-list">
    <h1>Liste des Decks</h1>

    <n-data-table
        :bordered="false"
        :columns="columns"
        :data="myDecks"
        striped
    />

    <n-modal v-model:show="showDetails">
      <n-card
          :bordered="false"
          :title="'Détails du deck'"
          aria-modal="true"
          role="dialog"
          size="huge"
          style="width: 800px; max-width: 90vw"
      >
        <n-grid v-if="selectedDeck && selectedDeck.cards" :cols="3" :x-gap="12" :y-gap="12">
          <n-gi v-for="pokemonCard in selectedDeck.cards.filter(card => card && card.id)" :key="pokemonCard.id">
            <PokemonCard :pokemonCard="pokemonCard"/>
          </n-gi>
        </n-grid>
        <template #footer>
          <n-button @click="closeDetails">Fermer</n-button>
        </template>
      </n-card>
    </n-modal>

    <n-modal v-model:show="DeleteConfirm">
      <n-card
          :bordered="false"
          aria-modal="true"
          role="dialog"
          size="small"
          style="width: 400px"
          title="Confirmer la suppression"
      >
        <p>Voulez-vous vraiment supprimer ce deck ?</p>
        <template #footer>
          <div style="display: flex; justify-content: flex-end; gap: 12px;">
            <n-button @click="DeleteConfirm = false">J'ai change d'avis</n-button>
            <n-button type="error" @click="confirmDeleteDeck">Bien sur</n-button>
          </div>
        </template>
      </n-card>
    </n-modal>
  </div>
</template>

<script lang="ts" setup>
import {computed, h, onMounted, ref} from 'vue';
import type {DataTableColumns} from 'naive-ui';
import {NButton, useMessage} from 'naive-ui';
import {useDeckStore} from '../stores/Deck.store';
import {storeToRefs} from 'pinia';
import {useUsersStore} from "../stores/Users.store";
import type {IDeck} from "../types/Deck.type";
import PokemonCard from '../components/PokemonCard.component.vue';

const deckStore = useDeckStore();
const userStore = useUsersStore();
const message = useMessage();
const {currentUser} = storeToRefs(userStore);
const {decks} = storeToRefs(deckStore);
const showDetails = ref(false);
const DeleteConfirm = ref(false);
const selectedDeck = ref<IDeck>({} as IDeck);

const columns = ref<DataTableColumns>([
  {
    title: 'ID',
    key: 'id',
    width: 80
  },
  {
    title: 'Nom du deck',
    key: 'name',
    width: 200
  },
  {
    title: 'Actions',
    key: 'actions',
    width: 250,
    render(row) {
      return h('div', { style: 'display: flex; gap: 8px;' }, [
        h(NButton, {
          size: 'small',
          onClick: () => openDetails(row)
        }, { default: () => 'Détails' }),
        h(NButton, {
          size: 'small',
          type: 'error',
          onClick: () => openDelete(row)
        }, { default: () => 'Supprimer' })
      ])
    }
  }
]);

const myDecks = computed(() => {
  return decks.value.filter(deck => deck.owner.id === currentUser.value?.id);
});

onMounted(async () => {
  await Promise.all([
    deckStore.fetchDecks(),
    userStore.fetchCurrentUser()
  ]);
});


function closeDetails() {
  showDetails.value = false;
}

function openDetails(deck: IDeck) {
  selectedDeck.value = deck;
  showDetails.value = true;
}

function openDelete(deck: IDeck) {
  selectedDeck.value = deck;
  DeleteConfirm.value = true;
}


function confirmDeleteDeck() {
  deckStore.removeDeck(selectedDeck?.value.id)
      .then(() => {
        message.success('Le deck a bien été supprimé');
        DeleteConfirm.value = false; 
        deckStore.fetchDecks()
      })
      .catch((error) => {
        message.error(`Erreur lors de la suppression: ${error.message}`);
      })
}

</script>

<style scoped>
.deck-list {
  padding: 40px 20px;
  max-width: 1200px;
  margin: 0 auto;
}

h1 {
  text-align: center;
  margin-bottom: 30px;
  font-size: 2rem;
  color: #333;
  letter-spacing: 1px;
}

.n-data-table {
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.n-data-table th {
  background-color: #f5f7fa;
  font-weight: 600;
  text-align: center;
}

.n-data-table td {
  text-align: center;
  padding: 12px;
}

.n-button {
  border-radius: 8px;
  font-weight: 600;
  transition: all 0.2s ease;
}

.n-button:hover {
  transform: scale(1.05);
}

.n-modal .n-card {
  border-radius: 16px;
  padding: 20px;
}

.n-modal .n-card__header {
  font-size: 1.4rem;
  font-weight: 600;
  color: #333;
}

.n-modal .n-card__footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.n-modal .n-button {
  padding: 10px 16px;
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

/* Spécial pour le modal de suppression */
.n-modal .n-card[size="small"] p {
  font-size: 1rem;
  margin: 16px 0;
  color: #555;
}

@media (max-width: 768px) {
  .deck-list {
    padding: 20px 10px;
  }

  .n-data-table {
    font-size: 0.9rem;
  }

  .n-modal .n-card {
    width: 90% !important;
  }

  .n-grid {
    grid-template-columns: repeat(2, 1fr) !important;
  }
}


</style>