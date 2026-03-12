import type { FC } from "react"
import { useChatStore } from "../store/chatStore"

const ConnectionStatus: FC = () => {

  const connected: boolean = useChatStore((s) => s.connected)

  return (
    <div>
      Status: {connected ? "🟢 Conectado" : "🔴 Desconectado"}
    </div>
  )
}

export default ConnectionStatus
