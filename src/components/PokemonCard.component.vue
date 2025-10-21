<template>
    <n-card class="pokemon-card" size="small">
      <template #header>
        <div class="card-header">
          <span class="pokemon-name">{{ pokemonCard?.name || 'Sans nom' }}</span>
          <span class="pokemon-hp"> PV {{ pokemonCard?.lifePoints || 0 }}</span>
        </div>
      </template>
  
      <template #header-extra>
        <div class="type-container">
          <n-tag
              v-if="pokemonCard?.type"
              :bordered="true"
              :color="{color: getPokemonTypeColor(pokemonCard.type.name), textColor: 'black'}"
              
          >
            {{ pokemonCard.type.name }}
          </n-tag>
        </div>
      </template>
  
      <template #cover>
        <img v-if="pokemonCard?.imageUrl" :src="pokemonCard.imageUrl" alt="pokemon-image" class="pokemon-image">
        <div v-else class="no-image">Image non disponible</div>
      </template>
  
      <template #default>
        <div class="pokemon-info">
          <p class="pokemon-size">
            Taille: {{ pokemonCard?.height || 'Non renseigné' }}m | Poids: {{ pokemonCard?.weight || 'Non renseigné' }}kg
          </p>
        </div>
  
        <div v-if="pokemonCard?.attack" class="pokemon-attacks">
          <div class="attack">
            <span class="attack-name">{{ pokemonCard.attack.name }}</span>
          </div>
          <span class="attack-damage"> inflige : {{ pokemonCard.attack.damages }} PV</span>
        </div>
      </template>
    </n-card>
  </template>
  
  <script lang="ts" setup>
  import type {IPokemonCard} from "../types/Pokemon.type";
  
  const props = defineProps<{ pokemonCard: IPokemonCard }>();
  
  const getPokemonTypeColor = (type: string = '') => {
    const colors: Record<string, string> = {
      FIRE: '#FF9C54', WATER: '#4A90E2', GRASS: '#8BC34A',BUG: '#CDDC39', NORMAL: '#9E9E9E',
      POISON: '#9C27B0', ELECTRIC: '#FFD54F', GROUND: '#795548',
    };
    return colors[type.toUpperCase()] ?? '#9E9E9E';
  };
  </script>