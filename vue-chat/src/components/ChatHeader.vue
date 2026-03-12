<script setup lang="ts">
import { useChatStore } from "../stores/chatStore"
import vueLogo from "../assets/vue.svg"

const store = useChatStore()
</script>

<template>

<div class="chat-header">

  <div class="header-logo">
    <img :src="vueLogo" width="28"/>
  </div>

  <div class="header-title">
    Vue Chat
  </div>

  <div class="status-icon">
    {{ store.connected ? "🟢" : "🔴" }}
  </div>

</div>

</template>
