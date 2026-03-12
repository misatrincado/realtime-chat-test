import { useEffect } from "react"
import { connectSocket } from "../services/socketService"
import { useChatStore } from "../store/chatStore"
import type { ChatMessage } from "../types/chat"

export const useSocket = () => {

  const addMessage = useChatStore((s) => s.addMessage)
  const setConnected = useChatStore((s) => s.setConnected)

  useEffect(() => {

    const socket = connectSocket()

    socket.on("connect", () => {
      setConnected(true)
    })

    socket.on("disconnect", () => {
      setConnected(false)
    })

    socket.on("message", (msg: ChatMessage) => {
      addMessage(msg)
    })

    return () => {
      socket.off("connect")
      socket.off("disconnect")
      socket.off("message")
    }

  }, [])

}
