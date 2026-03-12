<script setup lang="ts">
import { useChatStore } from "../stores/chatStore"
import vueLogo from "../assets/vue.svg"

const store = useChatStore()
const logout = () => {
  store.logout()
}
</script>

<template>
  <div class="chat-header">
    <div class="header-avatar">
      <img
        v-if="store.avatar"
        :src="store.avatar"
        class="avatar-img"
        alt="avatar"
      />
      <div v-else class="avatar-placeholder">🙂</div>
    </div>

    <div class="header-title">
      <img :src="vueLogo" class="header-logo" />
      <span>Vue Chat</span>
    </div>

    <div class="header-actions">

      <div class="status-icon">
        {{ store.connected ? "🟢" : "🔴" }}
      </div>

      <button class="logout-btn" @click="logout">
        Logout
      </button>

    </div>

  </div>
</template>

<style scoped>

.chat-header{
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding:10px 16px;
  background:#020617;
  color:white;
}

.header-avatar{
  display:flex;
  align-items:center;
}

.avatar-img{
  width:36px;
  height:36px;
  border-radius:50%;
  object-fit:cover;
}

.avatar-placeholder{
  width:36px;
  height:36px;
  border-radius:50%;
  background:#334155;
  display:flex;
  align-items:center;
  justify-content:center;
  font-size:18px;
}

.header-title{
  display:flex;
  align-items:center;
  gap:8px;
  font-weight:bold;
}

.header-logo{
  width:26px;
}

.header-actions{
  display:flex;
  align-items:center;
  gap:12px;
}

.logout-btn{
  background:#ef4444;
  border:none;
  color:white;
  padding:6px 10px;
  border-radius:6px;
  cursor:pointer;
  font-size:12px;
}

.logout-btn:hover{
  background:#dc2626;
}

</style>
