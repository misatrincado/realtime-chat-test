<script setup lang="ts">
import ChatWindow from "./components/ChatWindow.vue"
import { useSocket } from "./composables/useSocket"

useSocket()
</script>

<template>
  <div style="padding:20px">

    <h1>Chat Realtime</h1>

    <ChatWindow />

  </div>
</template>
