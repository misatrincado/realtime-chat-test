import { useState } from "react"
import type { FC, ChangeEvent } from "react"
import { getSocket } from "../services/socketService"
import { useChatStore } from "../store/chatStore"
import type { ChatMessage } from "../types/chat"

const MessageInput: FC = () => {

  const [text, setText] = useState<string>("")

  const username: string = useChatStore((s) => s.username)
  const setUsername = useChatStore((s) => s.setUsername)

  const handleTextChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setText(e.target.value)
  }

  const handleUsernameChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setUsername(e.target.value)
  }

  const sendMessage = (): void => {

    if (!text.trim()) return

    const socket = getSocket()

    const message: ChatMessage = {
      user: username,
      text,
      timestamp: Date.now()
    }

    socket.emit("message", message)

    setText("")
  }

  return (
    <div>

      <input
        className="username-input"
        placeholder="Tu nombre"
        value={username}
        onChange={handleUsernameChange}
      />

      <div className="chat-input-container">

        <input
          className="chat-input"
          placeholder="Escribir mensaje..."
          value={text}
          onChange={handleTextChange}
        />

        <button
          className="send-button"
          onClick={sendMessage}
        >
          →
        </button>

      </div>

    </div>
  )
}

export default MessageInput
