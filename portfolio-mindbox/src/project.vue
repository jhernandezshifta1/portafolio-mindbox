<script setup>
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
import { ref, onMounted } from 'vue'


const project = ref(null)
const htmlContent = ref('')

onMounted(async () => {
  const params = new URLSearchParams(window.location.search)
  const id = params.get('id')

  const res = await fetch('/data.json')
  const json = await res.json()
  project.value = json.projects[id]

  // Cargar el archivo HTML del proyecto
  const htmlRes = await fetch(`/${project.value.contentFile}`)
  htmlContent.value = await htmlRes.text()
})

</script>

<template>
<Header></Header>
  <section class="content" v-if="project">
    <h1>{{ project.title }}</h1>
    <img :src="project.image" :alt="project.title" />
    <p>{{ project.description }}</p>

    <div v-html="htmlContent"></div>

    <a href="index.html" class="button">⬅ Volver</a>
  </section>
  <Footer></Footer>
</template>
