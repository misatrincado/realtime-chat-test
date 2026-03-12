<script setup lang="ts">
import { ref } from "vue"
import { useChatStore } from "../stores/chatStore"

const store = useChatStore()

const name = ref<string>("")

const save = (): void => {

  if(!name.value.trim()) return

  store.setUsername(name.value.trim())

}
</script>

<template>

<div class="username-overlay">

  <div class="username-card">

    <h2>Bienvenido 👋</h2>

    <p>¿Cómo quieres que te vean en el chat?</p>

    <input
      class="username-input"
      v-model="name"
      placeholder="Tu nombre..."
    />

    <button
      class="username-btn"
      @click="save"
    >
      Entrar al chat
    </button>

  </div>

</div>

</template>
