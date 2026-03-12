import { useEffect, useRef } from "react"
import { useChatStore } from "../store/chatStore"

const MessageList = () => {
  const bottomRef = useRef<HTMLDivElement | null>(null)

  const messages = useChatStore(s=>s.messages)
  const username = useChatStore(s=>s.username)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  return (

    <div className="chat-messages">

      {messages.map((msg,i)=>{

        const mine = msg.user === username

        const time = new Date(msg.timestamp || Date.now())
          .toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})

        return(

          <div
            key={i}
            className={`message-row ${mine ? "self" : "other"}`}
          >

            <div className="message-bubble">

              <div className="message-header">

                <span className="message-user">
                  {msg.user}
                </span>

                <span className="message-time">
                  {time}
                </span>

              </div>

              <div className="message-text">
                {msg.text}
              </div>

            </div>

          </div>

        )

      })}
      <div ref={bottomRef}></div>
    </div>
  )
}

export default MessageList
