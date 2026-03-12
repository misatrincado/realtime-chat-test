export interface ChatMessage {
  id: string
  user: string
  text: string
  avatar: string
  timestamp: number
}

export interface ChatState {
  messages: ChatMessage[]
  connected: boolean
  username: string
  setUsername: (name: string) => void
  addMessage: (msg: ChatMessage) => void
  setConnected: (status: boolean) => void
}