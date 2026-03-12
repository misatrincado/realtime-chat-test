<script setup lang="ts">
import { ref } from "vue"
import { getSocket } from "../services/socketService"
import { useChatStore } from "../stores/chatStore"

const store = useChatStore()

const text = ref<string>("")

const send = (): void => {

  if(!text.value.trim()) return

  const socket = getSocket()

  socket.emit("message", {
    user: store.username,
    text: text.value,
    timestamp: Date.now()
  })

  text.value = ""

}
</script>

<template>

<div class="chat-input-area">

  <input
    class="chat-input"
    v-model="text"
    placeholder="Escribe un mensaje..."
  />

  <button
    class="send-btn"
    @click="send"
  >
    ➤
  </button>

</div>

</template>
