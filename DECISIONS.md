# Decisiones de Arquitectura y Estructura

Este documento detalla las razones detrás de la estructura del proyecto y las tecnologías seleccionadas.

## 1. Estructura del Proyecto
El proyecto sigue una estructura estándar de React (Create React App):
- **src/pages**: Separación de componentes de alto nivel que representan vistas completas.
- **src/services**: Abstracción de las llamadas a la API para facilitar el mantenimiento y la reutilización.
- **src/App.js**: Punto de entrada de la lógica de enrutamiento.

## 2. Dockerización
- **Dockerfile**: Se utiliza una imagen base de Node.js (slim) para mantener la ligereza. Aunque actualmente usa `npm start` (ideal para desarrollo), está preparado para ser extendido a una construcción multi-etapa con Nginx para producción.
- **Docker Compose**: Se ha añadido para orquestar el contenedor del frontend, permitiendo levantar todo el entorno con un solo comando (`docker-compose up`).

## 3. CI/CD (GitHub Actions)
Se ha implementado un flujo de trabajo que garantiza la calidad del código:
- **Linter y Tests**: Ejecución automática en cada subida de código para asegurar que no haya regresiones y que se cumplan los estándares de estilo.
- **Docker Build & Push (Multi-Registry)**: Automatización del empaquetado y publicación de la imagen tanto en GitHub Packages (ghcr.io) como en Google Artifact Registry.
- **Despliegue Continuo (Google Cloud Run)**: Se configuró el despliegue automático a Google Cloud Run para las ramas principales (`main` o `master`), permitiendo un entorno de producción/staging siempre actualizado.

## 4. Estrategia de Despliegue en la Nube
Se eligió **Google Cloud Run** por las siguientes razones:
- **Serverless**: Escalado automático a cero cuando no hay tráfico, optimizando costos.
- **Contenedores**: Facilidad para mover la aplicación entre entornos manteniendo la paridad.
- **Integración Nativa**: Excelente integración con GitHub Actions mediante acciones oficiales de Google.

## 4. Gestión de Dependencias
- Se utiliza `axios` para las peticiones HTTP por su facilidad para manejar interceptores y errores.
- `bootstrap` se utiliza para el diseño rápido de la interfaz de usuario.
