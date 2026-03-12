<script setup lang="ts">
import { computed } from "vue"
import { useChatStore } from "../stores/chatStore"
import type { ChatMessage } from "../types/chat"

const store = useChatStore()

const messages = computed<ChatMessage[]>(() => store.messages)

const username = computed<string>(() => store.username)
</script>

<template>

  <div>

    <div
      v-for="(msg, index) in messages"
      :key="index"
      :class="['message', msg.user === username ? 'self' : '']"
    >

      <div class="message-user">
        {{ msg.user }}
      </div>

      {{ msg.text }}

    </div>

  </div>

</template>
