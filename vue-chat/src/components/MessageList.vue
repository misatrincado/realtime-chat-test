<script setup lang="ts">
import { computed } from "vue"
import { useChatStore } from "../stores/chatStore"

const store = useChatStore()

const messages = computed(() => store.messages)
const username = computed(() => store.username)
</script>

<template>

<div class="chat-messages">

  <div
    v-for="(msg,i) in messages"
    :key="i"
    :class="[
      'message-row',
      msg.user === username ? 'self' : 'other'
    ]"
  >

    <div class="message-bubble">

      <div class="message-header">

        <span class="message-user">
          {{ msg.user }}
        </span>

        <span class="message-time">
          {{
            new Date(msg.timestamp)
            .toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})
          }}
        </span>

      </div>

      <div class="message-text">
        {{ msg.text }}
      </div>

    </div>

  </div>

</div>

</template>
