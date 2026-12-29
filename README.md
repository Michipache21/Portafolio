# Portafolio · Ricardo Calderon

Portafolio web (diseño "Terminal": negro, morado y verde) con **React + Vite** en el cliente y **Node + Express** en el servidor.

## Estructura

```
portfolio-ricardo/
├── package.json            # workspaces: client + server; scripts dev/build/start/test
├── .env.example            # PORT, CLIENT_ORIGIN
├── client/                 # React (Vite)
│   ├── public/cv-ricardo.pdf
│   └── src/
│       ├── main.jsx · App.jsx
│       ├── hooks/useProfile.js        # GET /api/profile
│       ├── styles/tokens.css          # colores, tipografía, espaciado
│       ├── styles/global.css
│       └── components/                # Nav, Hero, About, Projects, Experience,
│                                      # TechStack, Education, Contact, Decor, Icon…
└── server/                 # Node + Express
    ├── src/
    │   ├── index.js · app.js · config.js
    │   ├── routes/profile.js          # GET  /api/profile
    │   ├── routes/contact.js          # POST /api/contact (límite: 5 por 15 min)
    │   ├── services/contact.js        # validación del formulario
    │   ├── services/messages.js       # guarda mensajes (JSONL); cámbialo por correo
    │   ├── middleware/errors.js
    │   └── data/profile.json          # TODO el contenido del portafolio
    └── test/contact.test.js
```

## Empezar

```bash
npm install
cp .env.example .env
npm run dev        # API en :3001, cliente en :5173 (con proxy a /api)
npm test           # pruebas del servidor
npm run build && npm start   # producción: Node sirve client/dist
```

## Para editar contenido
Todo el texto (proyectos, experiencia, stack, enlaces) está en `server/src/data/profile.json`. Pendiente: reemplaza `linkedin` y agrega enlaces de cada proyecto en `links`.

## Siguientes pasos
1. Capturas de MAVA y Pay Tracker en las tarjetas.
2. Páginas de caso de estudio (`/proyectos/:slug`) con React Router.
3. Enviar el formulario por correo (Resend o Nodemailer) en `services/messages.js`.
4. Versión clara (tokens en `tokens.css` + `prefers-color-scheme`).
5. Despliegue: cliente en Cloudflare Pages y API en Render o Railway; o todo en un solo servicio Node.
