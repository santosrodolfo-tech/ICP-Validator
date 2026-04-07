# Humand · ICP Intelligence

Herramienta interna de Sales Intelligence para el equipo de Humand. Valida el fit ICP de prospectos con IA, segmentada por SMB / Growth / Strategic.

## ✨ Features

- 📊 **Mercado** — Análisis TAM/SAM/SOM con proyecciones 2025–2030
- ⚔️ **Competidores** — Mapa de posicionamiento + espacios en blanco
- 👥 **Perfiles ICP** — 3 arquetipos + 8 prospectos prioritarios
- 🎯 **Validador de Fit** — Ingresa cualquier URL, la IA evalúa el fit en 6 criterios
- ✍️ **Agente de Outreach** — Genera mensajes personalizados por canal (email, LinkedIn, WhatsApp, llamada)

---

## 🚀 Deploy en Vercel (5 minutos)

### Paso 1 — Sube el proyecto a GitHub

```bash
git init
git add .
git commit -m "Initial commit - Humand ICP Intelligence"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/humand-icp.git
git push -u origin main
```

### Paso 2 — Importa en Vercel

1. Ve a [vercel.com](https://vercel.com) → **Add New Project**
2. Selecciona tu repositorio `humand-icp`
3. Vercel detecta Vite automáticamente. No cambies nada en la configuración.
4. Click **Deploy** ← ¡aún NO funciona el validador hasta el paso 3!

### Paso 3 — Agrega la API Key de Anthropic ⚠️ CRÍTICO

1. En Vercel → tu proyecto → **Settings** → **Environment Variables**
2. Agrega:
   - **Name:** `ANTHROPIC_API_KEY`
   - **Value:** `sk-ant-...` (tu API key de Anthropic)
   - **Environment:** Production + Preview + Development
3. Click **Save**
4. Ve a **Deployments** → click en los tres puntos del último deploy → **Redeploy**

✅ Listo. El validador ya funciona con la API key segura en el servidor.

---

## 💻 Desarrollo local

```bash
# 1. Instala dependencias
npm install

# 2. Crea archivo de variables de entorno
echo "ANTHROPIC_API_KEY=sk-ant-TU_KEY_AQUI" > .env.local

# 3. Corre el servidor de desarrollo
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173)

> **Nota:** El archivo `.env.local` está en `.gitignore` — nunca se sube a GitHub.

---

## 🔐 Seguridad

La API key **nunca** toca el navegador. El flujo es:

```
Browser → /api/claude (Vercel serverless) → api.anthropic.com
```

El archivo `api/claude.js` actúa como proxy seguro usando `process.env.ANTHROPIC_API_KEY`.

---

## 📁 Estructura del proyecto

```
humand-icp/
├── api/
│   └── claude.js        ← Proxy seguro (Vercel serverless function)
├── src/
│   ├── App.jsx          ← Aplicación React completa
│   ├── main.jsx         ← Entry point
│   └── index.css        ← Estilos globales
├── public/
│   └── favicon.svg
├── index.html
├── vite.config.js
├── vercel.json          ← Routing config
└── package.json
```
