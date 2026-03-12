import { create } from "zustand"
import type { ChatMessage } from "../types/chat"

export interface ChatState {
  messages: ChatMessage[]
  connected: boolean
  username: string

  setUsername: (name: string) => void
  addMessage: (msg: ChatMessage) => void
  setConnected: (status: boolean) => void
}

export const useChatStore = create<ChatState>((set) => ({

  messages: [],
  connected: false,
  username: "Usuario",

  setUsername: (name: string) =>
    set({ username: name }),

  addMessage: (msg: ChatMessage) =>
    set((state: ChatState) => ({
      messages: [...state.messages, msg]
    })),

  setConnected: (status: boolean) =>
    set({ connected: status })

}))
