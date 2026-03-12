import { defineStore } from "pinia"
import type { ChatMessage } from "../types/chat"

export interface ChatState {
  messages: ChatMessage[]
  connected: boolean
  username: string | null
  avatar: string | null
}

export const useChatStore = defineStore("chat", {

  state: (): ChatState => ({
    messages: [],
    connected: false,
    username: localStorage.getItem("username") || null,
    avatar: localStorage.getItem("avatar") || null
  }),

  actions: {

    setUsername(name: string): void {
      this.username = name
      localStorage.setItem("username", name)
    },

    setAvatar(base64: string): void {
      this.avatar = base64
      localStorage.setItem("avatar", base64)
    },

    addMessage(msg: ChatMessage): void {
      this.messages.push(msg)
    },

    setConnected(status: boolean): void {
      this.connected = status
    },

    clearAvatar(): void {
      this.avatar = null
      localStorage.removeItem("avatar")
    },

    logout(): void {
      this.username = null
      this.avatar = null
      localStorage.removeItem("username")
      localStorage.removeItem("avatar")
    }

  }

})
