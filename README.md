# Realtime Chat – React + Vue + Socket.io

Aplicación de **chat en tiempo real** que demuestra comunicación entre **dos clientes distintos (React y Vue)** conectados al mismo **servidor Socket.io**.

El objetivo del proyecto es mostrar una **arquitectura simple y clara**, permitiendo enviar y recibir mensajes entre aplicaciones desarrolladas con diferentes frameworks.

---

## Arquitectura

El proyecto contiene tres aplicaciones:

- **backend** → servidor Node.js con Socket.io que gestiona las conexiones y retransmite los mensajes.
- **react-chat** → cliente de chat construido con React + Zustand.
- **vue-chat** → cliente de chat construido con Vue 3 + Pinia.

Ambos clientes se conectan al mismo servidor y pueden comunicarse entre sí.

---

## Ejecutar el proyecto

### Requisitos

- Node.js 18+
- npm
- Visual Studio Code

### Pasos

1. Abrir el proyecto en **VSCode**
2. Abrir la paleta de comandos: Cmd + Shift + P
3. Ejecutar: Tasks: Run Task
4. Seleccionar: run-all

Esto iniciará:

Backend → http://localhost:3001
React Chat → http://localhost:5173
Vue Chat → http://localhost:5174

Ambos frontends se conectarán automáticamente al servidor y podrán intercambiar mensajes en tiempo real.

## Características

- Chat en **tiempo real**
- Cliente **React**
- Cliente **Vue**
- Comunicación entre frameworks
- **Nombre de usuario configurable**
- **Avatar opcional**
- **Persistencia de nombre y avatar con localStorage**
- **Auto-scroll automático** al recibir mensajes
- **Indicador de estado de conexión**
- **Logout para limpiar sesión**

## Estructura frontend

Cada cliente sigue una estructura similar:

- **components** → interfaz del chat
- **services** → conexión con Socket.io
- **store** → estado global
- **types** → modelos de datos

---

## Flujo del chat

1. El usuario envía un mensaje desde el frontend.
2. El cliente emite el evento al servidor.
3. El servidor retransmite el mensaje a todos los clientes.
4. Cada aplicación actualiza su estado y renderiza el mensaje en tiempo real.