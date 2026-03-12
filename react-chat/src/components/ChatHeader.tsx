import type { FC } from "react"
import { useChatStore } from "../store/chatStore"
import reactLogo from "../assets/react.svg"

const ChatHeader: FC = () => {

  const connected = useChatStore(s => s.connected)
  const avatar = useChatStore(s => s.avatar)
  const logout = useChatStore(s => s.logout)

  return (

    <div className="chat-header">

      <div className="header-avatar">

        {avatar ? (
          <img
            src={avatar}
            className="avatar-img-header"
          />
        ) : (
          <div className="avatar-placeholder-header">
            🙂
          </div>
        )}

      </div>

      <div className="header-title">

        <img
          src={reactLogo}
          className="header-logo"
        />

        <span>
          React Chat
        </span>

      </div>

      <div className="header-actions">

        <div className="status-icon">
          {connected ? "🟢" : "🔴"}
        </div>

        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>

      </div>

    </div>

  )
}

export default ChatHeader
