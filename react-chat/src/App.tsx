import { useChatStore } from "./store/chatStore"
import { useSocket } from "./hook/useSocket"
import UsernameModal from "./components/UsernameModal"
import ChatHeader from "./components/ChatHeader"
import MessageList from "./components/MessageList"
import ChatInput from "./components/ChatInput"
import "./styles/chat.css"

function App(){

  useSocket() // ← IMPORTANTE

  const username = useChatStore(s => s.username)

  if(!username){
    return <UsernameModal/>
  }

  return(

    <div className="app-container">

      <ChatHeader/>

      <div className="chat-wrapper">

        <div className="chat-card">

          <MessageList/>

          <ChatInput/>

        </div>

      </div>

    </div>

  )

}

export default App
