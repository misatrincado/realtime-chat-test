<script setup lang="ts">
import { ref, onMounted } from "vue"
import { useChatStore } from "../stores/chatStore"

const store = useChatStore()

const name = ref<string>("")
const avatarPreview = ref<string>("")
const error = ref<string>("")

onMounted(() => {
 const savedName = localStorage.getItem("username")
  const savedAvatar = localStorage.getItem("avatar")

  if (savedName) {
    store.setUsername(savedName)
    name.value = savedName
  }

  if (savedAvatar) {
    store.setAvatar(savedAvatar)
    avatarPreview.value = savedAvatar
  }
})

const save = (): void => {
  if (!name.value.trim()) {
    error.value = "Por favor ingresa un nombre"
    return
  }

  store.setUsername(name.value.trim())
  localStorage.setItem("username", name.value.trim()) 
  if (avatarPreview.value) store.setAvatar(avatarPreview.value)
  error.value = ""
}

const handleAvatar = (e: Event): void => {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  const reader = new FileReader()
  reader.onload = () => {
    avatarPreview.value = reader.result as string
    store.setAvatar(avatarPreview.value)
  }
  reader.readAsDataURL(file)
}
</script>

<template>
  <div class="username-overlay">
    <div class="username-card">
      <h2>Bienvenido 👋</h2>
      <p>Ingresa tu nombre y opcionalmente selecciona un avatar</p>

      <!-- Avatar -->
      <div class="avatar-upload">
        <label class="avatar-preview" for="avatar-input">
          <img v-if="avatarPreview" :src="avatarPreview" class="avatar-img" />
          <div v-else class="avatar-placeholder">🙂</div>
        </label>
        <input
          id="avatar-input"
          type="file"
          accept="image/*"
          @change="handleAvatar"
          style="display: none;"
        />
      </div>
      <input
        class="username-input"
        v-model="name"
        placeholder="Tu nombre..."
      />
      <p v-if="error" style="color:red; margin-top:8px">{{ error }}</p>

      <button class="username-btn" @click="save">
        Entrar al chat
      </button>
    </div>
  </div>
</template>

<style scoped>
.username-overlay {
  position: fixed;
  inset: 0;
  background: rgba(2,6,23,0.8);
  display: flex;
  align-items: center;
  justify-content: center;
}

.username-card {
  background: white;
  color: #020617;
  padding: 30px;
  border-radius: 12px;
  width: 320px;
  text-align: center;
}

.avatar-upload {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-bottom: 12px;
}

.avatar-preview {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: #334155;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border: 2px solid #22c55e;
  margin-bottom: 12px;
  transition: transform 0.2s, box-shadow 0.2s;
}

.avatar-preview:hover {
  transform: scale(1.05);
  box-shadow: 0 0 10px #22c55e;
}

.avatar-img {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
}

.avatar-placeholder {
  font-size: 32px;
}

.username-input {
  width: 100%;
  padding: 10px;
  margin-top: 12px;
  border-radius: 8px;
  border: 1px solid #cbd5f5;
}

.username-btn {
  margin-top: 16px;
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  background: #22c55e;
  color: white;
  border: none;
  cursor: pointer;
  font-weight: bold;
}
.username-btn:hover {
  background: #16a34a;
}
</style>
