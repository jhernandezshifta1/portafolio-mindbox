import { createRouter, createWebHistory } from "vue-router"
import Home from "./components/Home.vue"
import About from "./components/About.vue"
import Project from "./components/Project.vue"
import Contact from "./components/Contact.vue"

const routes = [
  { path: "/", component: Home },
  { path: "/about", component: About },
  { path: "/contact", component: Contact },
  { path: "/project/:id", component: Project },
  { path: "/project", component: Project }
  
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
