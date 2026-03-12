<script setup lang="ts">
import { ref, watch, nextTick } from "vue"
import { useChatStore } from "../stores/chatStore"

const store = useChatStore()

const bottomRef = ref<HTMLElement | null>(null)

watch(
  () => store.messages,
  async () => {

    await nextTick()

    bottomRef.value?.scrollIntoView({
      behavior: "smooth"
    })

  },
  { deep: true }
)

</script>

<template>

  <div class="chat-messages">

    <div
      v-for="msg in store.messages"
      :key="msg.id"
      :class="['message-row', msg.user === store.username ? 'self' : 'other']"
    >
      <div class="message-bubble">
        <div class="message-header">
          <span class="message-user">
            {{ msg.user }}
          </span>
          <span class="message-time">
            {{ new Date(msg.timestamp || Date.now()).toLocaleTimeString([], { hour:'2-digit', minute:'2-digit' }) }}
          </span>
        </div>
        <div class="message-text">
          {{ msg.text }}
        </div>
      </div>
    </div>
    <div ref="bottomRef"></div>
  </div>
</template>
