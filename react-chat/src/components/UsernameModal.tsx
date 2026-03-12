import { useState, useEffect } from "react"
import { useChatStore } from "../store/chatStore"

const UsernameModal = () => {
  const setUsername = useChatStore(s => s.setUsername)
  const setAvatar = useChatStore(s => s.setAvatar)
  const storedAvatar = useChatStore(s => s.avatar)

  const [name, setName] = useState<string>("")
  const [preview, setPreview] = useState<string | null>(storedAvatar || null)
  const [error, setError] = useState<string>("")

  useEffect(() => {
    if (storedAvatar) setPreview(storedAvatar)
  }, [storedAvatar])

  const save = () => {
    if (!name.trim()) {
      setError("Por favor ingresa un nombre")
      return
    }
    setUsername(name.trim())
    if (preview) setAvatar(preview)
    setError("")
  }
  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const base64 = reader.result as string
      setPreview(base64)
      setAvatar(base64) // actualizar avatar inmediatamente
    }
    reader.readAsDataURL(file)
  }

  return (
    <div className="username-overlay">
      <div className="username-card">
        <h2>Bienvenido 👋</h2>
        <p>Ingresa tu nombre y selecciona un avatar</p>
        <div className="avatar-upload">
          <label className="avatar-preview" htmlFor="avatar-input">
            {preview ? (
              <img src={preview} className="avatar-img" />
            ) : (
              <div className="avatar-placeholder">🙂</div>
            )}
          </label>
          <input
            id="avatar-input"
            type="file"
            accept="image/*"
            onChange={handleAvatarUpload}
            style={{ display: "none" }}
          />
        </div>
        <input
          className="username-input"
          placeholder="Tu nombre..."
          value={name}
          onChange={e => setName(e.target.value)}
        />
        {error && <p style={{ color: "red", marginTop: "8px" }}>{error}</p>}

        <button className="username-btn" onClick={save}>
          Entrar al chat
        </button>
      </div>
    </div>
  )
}

export default UsernameModal
