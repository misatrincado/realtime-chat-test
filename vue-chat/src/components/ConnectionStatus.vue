<script setup lang="ts">
import { computed } from "vue"
import { useChatStore } from "../stores/chatStore"

const store = useChatStore()

const statusText = computed<string>(() => {
  return store.connected
    ? "🟢 Conectado"
    : "🔴 Desconectado"
})
</script>

<template>
  <div>
    Status: {{ statusText }}
  </div>
</template>
