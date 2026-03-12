import type { FC } from "react"
import { useChatStore } from "../store/chatStore"
import type { ChatMessage } from "../types/chat"

const MessageList: FC = () => {

  const messages: ChatMessage[] = useChatStore((s) => s.messages)
  const username: string = useChatStore((s) => s.username)

  return (
    <>
      {messages.map((msg: ChatMessage, index: number) => {

        const isSelf: boolean = msg.user === username

        return (
          <div
            key={index}
            className={`message ${isSelf ? "self" : ""}`}
          >
            <div className="message-user">{msg.user}</div>
            {msg.text}
          </div>
        )

      })}
    </>
  )
}

export default MessageList
