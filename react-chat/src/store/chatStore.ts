import { create } from "zustand"
import type { ChatMessage } from "../types/chat"

export interface ChatState {
  messages: ChatMessage[]
  connected: boolean
  username: string | null
  avatar: string
  setUsername: (name: string) => void
  setAvatar: (avatar: string) => void
  addMessage: (msg: ChatMessage) => void
  setConnected: (status: boolean) => void
  logout: () => void
}

export const useChatStore = create<ChatState>((set) => ({

  messages: [],
  connected: false,
  username: localStorage.getItem("username"),
  avatar: localStorage.getItem("avatar") || "",

  setUsername: (name: string) => {
    localStorage.setItem("username", name)
    set({
      username: name
    })
  },
  setAvatar: (avatar: string) => {
    localStorage.setItem("avatar", avatar)
    set({
      avatar
    })
  },

  addMessage: (msg: ChatMessage) =>
    set((state) => ({
      messages: [...state.messages, msg]
    })),

  setConnected: (status: boolean) =>
    set({ connected: status }),
    logout: () => {
      localStorage.removeItem("username")
      localStorage.removeItem("avatar")
    set({
      username: null,
      avatar: "",
      messages: []
    })
  }
}))
