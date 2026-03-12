import { useState } from "react"
import { getSocket } from "../services/socketService"
import { useChatStore } from "../store/chatStore"

const ChatInput = () => {

  const [text,setText] = useState("")

  const username = useChatStore(s=>s.username)

  const send = ()=>{

    if(!text.trim()) return

    const socket = getSocket()

    socket.emit("message",{
      user:username,
      text,
      timestamp:Date.now()
    })

    setText("")
  }

  return(

    <div className="chat-input-area">

      <input
        className="chat-input"
        placeholder="Escribe un mensaje..."
        value={text}
        onChange={(e)=>setText(e.target.value)}
      />

      <button
        className="send-btn"
        onClick={send}
      >
        ➤
      </button>

    </div>

  )
}

export default ChatInput
