# 🚀 Impulsa IA — Guía de Deploy

## Archivos del proyecto
```
impulsa-ia/
├── index.html      ← Tu página web completa
├── server.js       ← Servidor proxy (para el chatbot)
├── package.json    ← Dependencias Node.js
├── .env.example    ← Ejemplo de variables de entorno
└── README.md       ← Esta guía
```

---

## ⚙️ Cómo obtener tu API Key de Anthropic

1. Ve a **https://console.anthropic.com**
2. Crea una cuenta gratuita
3. Ve a **"API Keys"** → **"Create Key"**
4. Copia la clave (empieza con `sk-ant-...`)
5. Guárdala, solo se muestra una vez

---

## 💻 Correr en tu computadora (local)

### Requisitos
- Node.js 16+ instalado → https://nodejs.org

### Pasos
```bash
# 1. Entra a la carpeta
cd impulsa-ia

# 2. Instala dependencias
npm install

# 3. Crea tu archivo .env con tu API Key
# Copia .env.example como .env y pon tu key:
ANTHROPIC_API_KEY=sk-ant-TU-KEY-AQUI

# 4. Inicia el servidor
npm start

# 5. Abre en tu navegador:
# http://localhost:3000
```

---

## 🌐 Deploy en Railway (RECOMENDADO — gratis y fácil)

Railway es la forma más fácil de publicar un servidor Node.js.

1. Ve a **https://railway.app** → crea cuenta con GitHub
2. Haz clic en **"New Project" → "Deploy from GitHub"**
3. Sube esta carpeta a un repositorio de GitHub primero:
   ```bash
   git init
   git add .
   git commit -m "Impulsa IA launch"
   git push origin main
   ```
4. Conecta el repo en Railway
5. En Railway ve a **Variables** y agrega:
   ```
   ANTHROPIC_API_KEY = sk-ant-TU-KEY-AQUI
   ```
6. Railway despliega automáticamente y te da una URL pública
7. Para dominio propio: **Settings → Custom Domain**

---

## 🌐 Deploy en Render (también gratis)

1. Ve a **https://render.com** → cuenta gratis
2. **New → Web Service → Connect GitHub repo**
3. Configura:
   - Build Command: `npm install`
   - Start Command: `npm start`
4. En **Environment Variables** agrega:
   ```
   ANTHROPIC_API_KEY = sk-ant-TU-KEY-AQUI
   ```
5. Deploy automático ✅

---

## 🌐 Deploy en VPS / Hosting propio

Si tienes un servidor (DigitalOcean, AWS, etc.):

```bash
# Instalar Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clonar/subir archivos y entrar a la carpeta
cd impulsa-ia
npm install

# Instalar PM2 para mantener el servidor activo
npm install -g pm2

# Crear .env con tu API key
echo "ANTHROPIC_API_KEY=sk-ant-TU-KEY" > .env

# Iniciar con PM2
pm2 start server.js --name "impulsa-ia"
pm2 startup
pm2 save
```

---

## 🔑 Seguridad importante

- **NUNCA** subas tu API Key a GitHub público
- Agrega `.env` a `.gitignore`
- Usa siempre variables de entorno en producción

---

## 📞 Soporte
- WhatsApp: 4432243728
- Email: coronac668@gmail.com
