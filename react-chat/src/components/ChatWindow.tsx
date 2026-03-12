import MessageList from "./MessageList"
import MessageInput from "./MessageInput"
import ConnectionStatus from "./ConnectionStatus"
import reactLogo from "../assets/react.svg"
import { useChatStore } from "../store/chatStore"

const ChatWindow = () => {
  const avatar = useChatStore(s => s.avatar)

  return (
    <div className="chat-container">
      <div className="chat-header">
        <div className="chat-avatar">
          {avatar ? (
            <img src={avatar} alt="avatar" className="avatar-img" />
          ) : (
            <div className="avatar-placeholder">🙂</div>
          )}
        </div>
        <div className="chat-title">
          <img src={reactLogo} className="logo-img" />
          <span className="chat-title-text">React Chat</span>
        </div>
        <ConnectionStatus />
      </div>
      <div className="chat-messages">
        <MessageList />
      </div>
      <div className="chat-footer">
        <MessageInput />
      </div>
    </div>
  )
}

export default ChatWindow
