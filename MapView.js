<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Estado reactivo
const zonas = reactive([
  { id: 1, nombre: 'Bosque Verde', desbloqueada: true },
  { id: 2, nombre: 'Cueva Oscura', desbloqueada: false },
  { id: 3, nombre: 'Lago Cristal', desbloqueada: false }
])

// Función para desbloquear zonas
const desbloquearZona = (id) => {
  const zona = zonas.find(z => z.id === id)
  if (zona) zona.desbloqueada = true
}

// Entrar a una zona
const entrarZona = (zona) => {
  if (zona.desbloqueada) {
    router.push(`/zone/${zona.id}`)
  } else {
    alert('Zona bloqueada')
  }
}
</script>

<template>
  <h1>Mapa de Zonas</h1>

  <ul>
    <li v-for="zona in zonas" :key="zona.id">
      {{ zona.nombre }} —
      <strong>{{ zona.desbloqueada ? 'Desbloqueada' : 'Bloqueada' }}</strong>

      <button @click="entrarZona(zona)">Entrar</button>
      <button v-if="!zona.desbloqueada" @click="desbloquearZona(zona.id)">
        Desbloquear
      </button>
    </li>
  </ul>
</template>
