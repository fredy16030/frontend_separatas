# Kódigo POS - Gestión de Separatas (Frontend)

Este es el frontend de la aplicación de Gestión de Separatas para Kódigo POS, desarrollado con React.

## 🚀 Despliegue Local

Puedes levantar el proyecto de dos formas: usando Docker (recomendado) o directamente con Node.js.

### Requisitos Previos
- [Docker](https://www.docker.com/) y [Docker Compose](https://docs.docker.com/compose/)
- O [Node.js](https://nodejs.org/) (v20 o superior) y `npm`

### Opción 1: Con Docker Compose (Recomendado)
Este comando levanta la aplicación en modo desarrollo con recarga en caliente.

```bash
docker-compose up --build
```
La aplicación estará disponible en [http://localhost:3000](http://localhost:3000).

### Opción 2: Sin Docker
1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Iniciar la aplicación:
   ```bash
   npm start
   ```
La aplicación estará disponible en [http://localhost:3000](http://localhost:3000).

---

## 🌐 Despliegue en la Nube (Google Cloud Run)

La aplicación está configurada para desplegarse automáticamente en Google Cloud Run mediante GitHub Actions.

### Configuración de Secretos en GitHub
Para que el despliegue funcione, debes configurar los siguientes secretos en tu repositorio (`Settings > Secrets and variables > Actions`):

1. `GCP_PROJECT_ID`: El ID de tu proyecto en Google Cloud.
2. `GCP_SA_KEY`: El contenido del archivo JSON de tu Service Account con permisos de:
   - Cloud Run Admin
   - Artifact Registry Administrator
   - Storage Admin
   - Service Account User
3. `GCP_REGION`: (Opcional) Región de despliegue (defecto: `us-central1`).
4. `GCP_AR_NAME`: (Opcional) Nombre del repositorio en Artifact Registry (defecto: `separatas-repo`).
5. `GCP_SERVICE_NAME`: (Opcional) Nombre del servicio en Cloud Run (defecto: `separatas-frontend`).

---

## 📁 Estructura del Proyecto

```text
frontend_separatas/
├── .github/workflows/   # Flujos de CI/CD (GitHub Actions)
├── public/              # Archivos públicos estáticos
├── src/                 # Código fuente de la aplicación
│   ├── components/      # Componentes reutilizables de React
│   ├── pages/           # Vistas principales (páginas) de la aplicación
│   ├── services/        # Servicios para comunicación con la API (Axios)
│   ├── App.js           # Enrutamiento y estructura base
│   └── index.js         # Punto de entrada de React
├── DECISIONS.md         # Documentación de decisiones técnicas
├── docker-compose.yml   # Orquestación de contenedores
└── Dockerfile           # Definición de la imagen Docker
```

---

## 🛠️ Scripts Disponibles

En el directorio del proyecto, puedes ejecutar:

- `npm start`: Inicia la aplicación en modo desarrollo.
- `npm run build`: Compila la aplicación para producción en la carpeta `build`.
- `npm test`: Lanza el ejecutor de pruebas.
- `npm run lint`: (vía npx) Ejecuta ESLint para verificar el estilo del código.

---

## ⚙️ Configuración
La aplicación utiliza la variable de entorno `REACT_APP_API_URL` para conectarse al backend. Por defecto, apunta a `http://localhost:8000/api/v1`.
