<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const project = ref(null)

onMounted(async () => {
  try {
    const res = await fetch('/data.json')
    const json = await res.json()

    const id = Number(route.params.id)
    project.value = json.projects.find(p => p.id === id)
  } catch (err) {
    console.error('Error al cargar el proyecto:', err)
  }
})
</script>

<template>
  <section class="box content" v-if="project">
    <h1>{{ project.title }}</h1>
    <img :src="project.image" :alt="project.title" />
    <p>{{ project.description }}</p>

    <router-link to="/" class="button">⬅ Volver</router-link>
  </section>

  <p v-else>Cargando proyecto...</p>
</template>
