<script setup>
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
import { ref, onMounted } from 'vue';

const navItems = [
  { name: 'Home', link: '/' },
  { name: 'Homework', link: '/homework' },
  { name: 'Notes', link: '/notes' },
  { name: 'Inspiration', link: '/inspiration' },
  { name: 'Configuration', link: '/configuration' }
];

const projects = ref([])

onMounted(async () => {
  const params = new URLSearchParams(window.location.search)

  try {
    const res = await fetch('/data.json')
    const json = await res.json()
    projects.value = json.projects ?? json
  } catch (err) {
    console.error('failed to load projects.josn', err)
  }
})
</script>

<template>
  <Header :nav-entries="navItems"></Header>

  <!--SECCIÓN ÚLTIMAS INSPIRACIONES-->
  <!--content para alinear el contenido-->
  <section class="inspiration content">
    <h2>Últimas inspiraciones sobre Colombia</h2>
    <div>
      <!--Grupo de cards-->
      <!--contenido card-1-->
      <article v-for="(project, index) in projects" :key="index" class="card">
        <a :href="'project.html?id=' + project.id">
          <img :src="project.image" loading="lazy" :alt="project.title" />
        </a>
        <div class="info">
          <div class="txt">
            <h3>{{ project.title }}</h3>
            <p>{{ project.description }}</p>
          </div>
          <a class="button" :href="'project.html?id=' + project.id">
            <img src="../src/assets/images/icon-moreview.svg" alt="">
          </a>
        </div>
      </article>
    </div>
  </section>
  <Footer></Footer>

</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}

.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}

.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
