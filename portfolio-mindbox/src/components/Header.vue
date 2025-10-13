<template>
  <header>
    <div class="menu content">
      <a href="/" class="logo">
        <img src="../assets/images/logo-mind-box.svg" alt="Mindbox" />
      </a>

      <nav class="main-menu">
        <ul>
          <li v-for="entry in navEntries" :key="entry.name">
            <a :href="entry.link">{{ entry.name }}</a>
          </li>
        </ul>
      </nav>

      <nav class="settings">
        <a href="#"><span class="material-symbols-outlined">search</span></a>
        <a href="#"><span class="material-symbols-outlined">notifications</span></a>
        <a href="#"><span class="material-symbols-outlined">settings_heart</span></a>
        <a href="#"><span class="material-symbols-outlined">person</span></a>
        <span class="user-img">
          <img src="../assets/images/user.jpg" alt="user" />
        </span>
      </nav>
    </div>
  </header>
</template>

<script setup>
defineProps({
  navEntries: Array,
})
</script>
