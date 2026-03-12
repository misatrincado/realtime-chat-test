import { useState } from "react"
import { useChatStore } from "../store/chatStore"

const UsernameModal = () => {

  const setUsername = useChatStore(s => s.setUsername)

  const [name,setName] = useState("")

  const save = () => {

    if(!name.trim()) return

    setUsername(name.trim())

  }

  return (

    <div className="username-overlay">

      <div className="username-card">

        <h2>Bienvenido 👋</h2>

        <p>¿Cómo quieres que te vean en el chat?</p>

        <input
          className="username-input"
          placeholder="Tu nombre..."
          value={name}
          onChange={(e)=>setName(e.target.value)}
        />

        <button
          className="username-btn"
          onClick={save}
        >
          Entrar al chat
        </button>

      </div>

    </div>

  )

}

export default UsernameModal
