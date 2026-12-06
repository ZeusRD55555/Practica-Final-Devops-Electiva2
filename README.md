# Práctica Final DevOps - Electiva 2

Aplicación web Hola Mundo hecha con Node.js y Express. Incluye pruebas unitarias con Jest, imagen Docker y despliegue automático con GitHub Actions.

## Ejecutar localmente

```bash
npm install
npm test
npm start
```

La app queda disponible en `http://localhost:3000`.

## Docker

```bash
docker build -t zeusrd55555/practica-final-devops-electiva2:latest .
docker run -p 3000:3000 zeusrd55555/practica-final-devops-electiva2:latest
```

## GitHub Actions

Al hacer push a `main` el workflow:

1. Instala las dependencias.
2. Ejecuta las pruebas unitarias.
3. Construye y sube la imagen a Docker Hub.
4. Despliega la aplicación en Render.

Secretos necesarios: `DOCKERHUB_USERNAME`, `DOCKERHUB_TOKEN`, `RENDER_API_KEY` y `RENDER_SERVICE_ID`.

## Enlaces

- Docker Hub: https://hub.docker.com/r/zeusrd55555/practica-final-devops-electiva2
