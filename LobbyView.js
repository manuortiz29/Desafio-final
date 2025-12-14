<script setup>
import { ref } from 'vue'

// 🟨 Estado 1 – NPCs
const npcs = ref(['NPC Guardia', 'NPC Comerciante'])

const agregarNPC = () => {
  npcs.value.push(`NPC Visitante ${npcs.value.length + 1}`)
}

// 🟨 Estado 2 – Entrenadores Online
const mostrarEntrenadores = ref(false)
const entrenadores = ref(['Ash', 'Misty', 'Brock'])

// 🟨 Estado 3 – Captura Pokémon
const capturaActiva = ref(false)

const iniciarCaptura = () => {
  capturaActiva.value = true
}
</script>

<template>
  <h1>Lobby Principal</h1>

  <!-- NPCs -->
  <section>
    <h2>NPCs</h2>
    <button @click="agregarNPC">Agregar NPC visitante</button>
    <ul>
      <li v-for="npc in npcs" :key="npc">{{ npc }}</li>
    </ul>
  </section>

  <!-- Entrenadores -->
  <section>
    <h2>Entrenadores Online</h2>
    <label>
      <input type="checkbox" v-model="mostrarEntrenadores" />
      Mostrar entrenadores
    </label>

    <ul v-if="mostrarEntrenadores">
      <li v-for="entrenador in entrenadores" :key="entrenador">
        {{ entrenador }}
      </li>
    </ul>
  </section>

  <!-- Captura Pokémon -->
  <section>
    <h2>Captura Pokémon</h2>
    <button @click="iniciarCaptura">Iniciar Captura</button>
    <p v-if="capturaActiva">Buscando Pokémon salvaje…</p>
  </section>
</template>
