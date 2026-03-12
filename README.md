## Ejecutar el proyecto

El repositorio incluye **tareas de VSCode** para levantar todo el entorno de desarrollo rápidamente.

### Requisitos

- Node.js 18+
- npm
- Visual Studio Code

### Ejecutar todo el entorno

1. Abrir el proyecto en **VSCode**
2. Abrir la paleta de comandos:

Cmd + Shift + P

3. Ejecutar:

Tasks: Run Task

4. Seleccionar:

run-all

Esto iniciará los tres servicios en paralelo:

- **Backend Socket.io** → http://localhost:3001  
- **React Chat** → http://localhost:5173  
- **Vue Chat** → http://localhost:5174  

Ambas aplicaciones frontend se conectan al **mismo servidor Socket.io**, permitiendo enviar y recibir mensajes en tiempo real entre React y Vue.

---

## Decisiones técnicas

- **TypeScript** para tipado fuerte y mayor mantenibilidad.
- **Separación de responsabilidades** entre componentes UI, estado y servicios.
- **Servicio dedicado para Socket.io** para centralizar la conexión y evitar múltiples instancias.
- **Estado global**:
  - React → Zustand
  - Vue → Pinia
- **Componentización** del chat (Header, MessageList, MessageInput) para mantener el código modular.

---

## Arquitectura

El repositorio se compone de tres aplicaciones independientes:

backend/
react-chat/
vue-chat/


### Backend

Servidor mínimo en **Node.js + Socket.io** encargado de manejar conexiones y retransmitir los mensajes a todos los clientes conectados.

### Frontend

Cada aplicación frontend sigue una estructura similar:

- **components/** → componentes de interfaz
- **services/** → conexión con Socket.io
- **store / stores/** → manejo de estado global
- **types/** → modelos de datos compartidos

El flujo de mensajes es:

1. El usuario envía un mensaje desde el frontend.
2. El cliente emite el evento `message` al servidor.
3. El servidor lo retransmite a todos los clientes conectados.
4. Cada aplicación actualiza su estado y renderiza el mensaje en tiempo real.
