import { onMounted, onUnmounted } from "vue"
import { connectSocket } from "../services/socketService"
import { useChatStore } from "../stores/chatStore"
import type { ChatMessage } from "../types/chat"
import type { Socket } from "socket.io-client"

export function useSocket(): void {

  const store = useChatStore()

  let socket: Socket

  onMounted(() => {

    socket = connectSocket()

    socket.on("connect", () => {
      store.setConnected(true)
    })

    socket.on("disconnect", () => {
      store.setConnected(false)
    })

    socket.on("message", (msg: ChatMessage) => {
      store.addMessage(msg)
    })

  })

  onUnmounted(() => {

    socket.off("connect")
    socket.off("disconnect")
    socket.off("message")

  })

}
