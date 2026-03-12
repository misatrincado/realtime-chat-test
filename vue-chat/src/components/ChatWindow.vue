<script setup lang="ts">
import MessageList from "./MessageList.vue"
import MessageInput from "./MessageInput.vue"
import ConnectionStatus from "./ConnectionStatus.vue"
import vueLogo from "../assets/vue.svg"
</script>

<template>

<div class="chat-container">

  <div class="chat-header">

    <div class="chat-title">
      <img :src="vueLogo" width="30"/>
      <h2>Vue Chat</h2>
    </div>

    <ConnectionStatus />

  </div>

  <div class="chat-messages">
    <MessageList />
  </div>

  <div class="chat-footer">
    <MessageInput />
  </div>

</div>

</template>
