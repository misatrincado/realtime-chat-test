<script setup lang="ts">
import { ref } from "vue"
import { getSocket } from "../services/socketService"
import { useChatStore } from "../stores/chatStore"
import type { ChatMessage } from "../types/chat"

const text = ref<string>("")

const store = useChatStore()

const handleUsernameChange = (event: Event): void => {

  const target = event.target as HTMLInputElement

  store.setUsername(target.value)

}

const sendMessage = (): void => {

  if (!text.value.trim()) return

  const socket = getSocket()

  const message: ChatMessage = {
    user: store.username,
    text: text.value,
    timestamp: Date.now()
  }

  socket.emit("message", message)

  text.value = ""

}
</script>

<template>

<div>

  <input
    class="username-input"
    placeholder="Tu nombre"
    :value="store.username"
    @input="handleUsernameChange"
  />

  <div class="chat-input-container">

    <input
      class="chat-input"
      v-model="text"
      placeholder="Escribir mensaje..."
    />

    <button
      class="send-button"
      @click="sendMessage"
    >
      →
    </button>

  </div>

</div>

</template>
