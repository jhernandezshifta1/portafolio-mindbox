<script setup>
import { ref, onMounted } from 'vue'

const projects = ref([])

onMounted(async () => {
  try {
    const res = await fetch('/data.json')
    const json = await res.json()
    projects.value = json.projects ?? json
  } catch (err) {
    console.error('Error al cargar proyectos:', err)
  }
})
</script>

<template>
  <section class="inspiration content">
    <h2>Últimas inspiraciones sobre Colombia</h2>
    <div>
      <article v-for="(project, index) in projects" :key="index" class="card">
        <!-- usamos router-link para navegación interna -->
        <router-link :to="'/project/' + project.id">
          <img :src="project.image" loading="lazy" :alt="project.title" />
        </router-link>

        <div class="info">
          <div class="txt">
            <h3>{{ project.title }}</h3>
            <p>{{ project.description }}</p>
          </div>
          <router-link class="button" :to="'/project/' + project.id">
            <img src="../assets/images/icon-moreview.svg" alt="ver más" />
          </router-link>
        </div>
      </article>
    </div>
  </section>
</template>
