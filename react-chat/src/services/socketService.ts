import { io, Socket } from "socket.io-client"

let socket: Socket | null = null

export const connectSocket = (): Socket => {

  socket = io("http://localhost:3001", {
    reconnection: true
  })

  return socket
}

export const getSocket = (): Socket => {
  if (!socket) {
    throw new Error("Socket not initialized")
  }

  return socket
}
