<script setup>
import { ref, onMounted } from 'vue'

const name = ref('')
const email = ref('')
const comment = ref('')
const messages = ref([])

//MockAPI
const API_URL = 'https://68f3d5a1fd14a9fcc429fee6.mockapi.io/api/v1/message'

//Enviar mensaje al MockAPI
const handleSubmit = async () => {
  if (!name.value || !email.value || !comment.value) {
    alert('Por favor completa todos los campos.')
    return
  }

  const newMessage = {
    name: name.value,
    email: email.value,
    comment: comment.value,
    date: new Date().toLocaleString(),
  }

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newMessage),
    })

    if (!res.ok) throw new Error('Error al guardar el mensaje')

    const savedMessage = await res.json()
    messages.value.push(savedMessage)

    // Limpiar formulario
    name.value = ''
    email.value = ''
    comment.value = ''
    alert('Mensaje enviado correctamente')
  } catch (err) {
    console.error('Error al enviar el mensaje:', err)
    alert('Error al enviar el mensaje.')
  }
}

// Cargar mensajes
onMounted(async () => {
  try {
    const res = await fetch('https://68f3d5a1fd14a9fcc429fee6.mockapi.io/api/v1/message')
    messages.value = await res.json()
  } catch (err) {
    console.error('Error al cargar mensajes:', err)
  }
})
</script>

<template>
  <section class="inspiration-add content">
    <h2>Contáctanos</h2>

    <form @submit.prevent="handleSubmit" class="inspiration-form">
      <label>
        Nombre:
        <input type="text" v-model="name" placeholder="Tu nombre" />
      </label>

      <label>
        Email:
        <input type="email" v-model="email" placeholder="tu@email.com" />
      </label>

      <label>
        Comentario:
        <textarea v-model="comment" placeholder="Escribe tu mensaje aquí..."></textarea>
      </label>

      <button type="submit" class="button">Enviar</button>
    </form>

    <hr />

    <div v-if="messages.length">
      <h3>Mensajes enviados</h3>
      <ul>
        <li v-for="(msg, index) in messages" :key="msg.id">
          <strong>{{ msg.name }}</strong> ({{ msg.email }})
          <br />
          {{ msg.comment }}
          <br />
          <small>{{ msg.date }}</small>
        </li>
      </ul>
    </div>
  </section>
</template>

