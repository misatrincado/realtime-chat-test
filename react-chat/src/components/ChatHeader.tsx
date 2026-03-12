import type { FC } from "react"
import { useChatStore } from "../store/chatStore"
import reactLogo from "../assets/react.svg"

const ChatHeader: FC = () => {

  const connected = useChatStore(s => s.connected)

  return (
    <div className="chat-header">

      <div className="header-logo">
        <img src={reactLogo} width={28}/>
      </div>

      <div className="header-title">
        React Chat
      </div>

      <div className="status-icon">
        {connected ? "🟢" : "🔴"}
      </div>

    </div>
  )
}

export default ChatHeader
