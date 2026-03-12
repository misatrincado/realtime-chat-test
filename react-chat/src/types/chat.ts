export interface ChatMessage {
  user: string
  text: string
  timestamp?: number
}

export interface ChatState {
  messages: ChatMessage[]
  connected: boolean
  username: string
  setUsername: (name: string) => void
  addMessage: (msg: ChatMessage) => void
  setConnected: (status: boolean) => void
}