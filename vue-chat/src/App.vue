<script setup lang="ts">

import { useChatStore } from "./stores/chatStore"
import { useSocket } from "./composables/useSocket"

import UsernameModal from "./components/UsernameModal.vue"
import ChatHeader from "./components/ChatHeader.vue"
import MessageList from "./components/MessageList.vue"
import ChatInput from "./components/ChatInput.vue"

const store = useChatStore()

useSocket()

</script>

<template>

<UsernameModal v-if="store.username === null" />

<div v-else class="app-container">

  <ChatHeader/>

  <div class="chat-wrapper">

    <div class="chat-card">

      <MessageList/>

      <ChatInput/>

    </div>

  </div>

</div>

</template>
