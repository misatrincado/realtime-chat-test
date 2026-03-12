import MessageList from "./MessageList"
import MessageInput from "./MessageInput"
import ConnectionStatus from "./ConnectionStatus"
import reactLogo from "../assets/react.svg"

const ChatWindow = () => {

  return (
    <div className="chat-container">

      <div className="chat-header">

        <div className="chat-title">
          <img src={reactLogo} width={30} />
          <h2>React Chat</h2>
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
