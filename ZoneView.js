<script setup>
import { useRoute } from 'vue-router'
import { computed } from 'vue'

const route = useRoute()
const zonaId = route.params.id

// Tabla de Pokémon permitidos
const tablaPokemon = {
  1: ['Bulbasaur', 'Caterpie'],
  2: ['Zubat', 'Geodude'],
  3: ['Psyduck', 'Magikarp']
}

const pokemonesPermitidos = computed(() => {
  return tablaPokemon[zonaId] || []
})
</script>

<template>
  <h1>Zona {{ zonaId }}</h1>

  <h3>Pokémon permitidos:</h3>
  <ul>
    <li v-for="poke in pokemonesPermitidos" :key="poke">
      {{ poke }}
    </li>
  </ul>
</template>
