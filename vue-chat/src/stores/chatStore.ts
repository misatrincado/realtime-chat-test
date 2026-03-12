import { defineStore } from "pinia"
import type { ChatMessage } from "../types/chat"

export interface ChatState {
  messages: ChatMessage[]
  connected: boolean
  username: string
}

export const useChatStore = defineStore("chat", {

  state: (): ChatState => ({
    messages: [],
    connected: false,
    username: "Usuario"
  }),

  actions: {

    setUsername(name: string): void {
      this.username = name
    },

    addMessage(msg: ChatMessage): void {
      this.messages.push(msg)
    },

    setConnected(status: boolean): void {
      this.connected = status
    }

  }

})
