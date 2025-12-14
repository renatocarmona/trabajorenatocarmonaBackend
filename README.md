# API de Tareas con Express

## Descripción
API RESTful básica para gestionar tareas (crear, leer, actualizar y eliminar) utilizando Node.js y Express. Los datos se almacenan en memoria dentro de `data.js` como un array de objetos.

## Requisitos
- Node.js 18+

## Instalación
```bash
npm init -y
npm install express
```

## Ejecución
```bash
node index.js
```
Servidor en `http://localhost:3000`.

### Scripts
```bash
npm run start
```
Inicia el servidor con `node index.js`.

## Endpoints
- `GET /api/tasks` → Lista todas las tareas
- `GET /api/tasks/:id` → Obtiene una tarea por id
- `POST /api/tasks` → Crea una tarea
- `PUT /api/tasks/:id` → Actualiza una tarea
- `DELETE /api/tasks/:id` → Elimina una tarea

## Validaciones
- `POST` requiere `titulo` (string) y `completada` (boolean). `descripcion` opcional (string).
- `PUT` valida los tipos de los campos presentes (`titulo`, `descripcion`, `completada`).
- Errores: `400` datos inválidos, `404` recurso inexistente.

## Ejemplos de Pruebas (curl)

### 1. GET → Listar todos los registros
Petición:
```bash
curl.exe http://localhost:3000/api/tasks
```
Respuesta JSON (inicial):
```json
[
  {
    "id": 1,
    "titulo": "Organizar notas",
    "descripcion": "Revisión del cuaderno",
    "completada": false
  },
  {
    "id": 2,
    "titulo": "Preparar informe",
    "descripcion": "Resumen semanal",
    "completada": false
  }
]
```

### 2. POST → Crear un nuevo registro
Petición:
```bash
curl.exe -X POST -H "Content-Type: application/json" \
  -d '{"titulo":"Estudiar","descripcion":"Repasar Express","completada":false}' \
  http://localhost:3000/api/tasks
```
Respuesta JSON:
```json
{
  "id": 3,
  "titulo": "Estudiar",
  "descripcion": "Repasar Express",
  "completada": false
}
```

### 3. PUT → Actualizar un registro existente
Petición (marcar completada la id 1):
```bash
curl.exe -X PUT -H "Content-Type: application/json" \
  -d '{"completada":true}' \
  http://localhost:3000/api/tasks/1
```
Respuesta JSON:
```json
{
  "id": 1,
  "titulo": "Organizar notas",
  "descripcion": "Revisión del cuaderno",
  "completada": true
}
```

### 4. DELETE → Eliminar un registro
Petición (eliminar la id 2):
```bash
curl.exe -X DELETE http://localhost:3000/api/tasks/2
```
Respuesta JSON:
```json
{
  "eliminado": {
    "id": 2,
    "titulo": "Preparar informe",
    "descripcion": "Resumen semanal",
    "completada": false
  }
}
```

### 5. GET final
Petición:
```bash
curl.exe http://localhost:3000/api/tasks
```
Respuesta JSON:
```json
[
  {
    "id": 1,
    "titulo": "Organizar notas",
    "descripcion": "Revisión del cuaderno",
    "completada": true
  },
  {
    "id": 3,
    "titulo": "Estudiar",
    "descripcion": "Repasar Express",
    "completada": false
  }
]
```

## Capturas de pantalla
- Agregar imágenes de las pruebas realizadas (terminal o Postman) mostrando cada operación: `GET`, `POST`, `PUT`, `DELETE`.
- Incluirlas en este README o en una carpeta `screenshots/` referenciada aquí.

## Estructura del Proyecto
```
.
├── data.js
├── index.js
├── routes.js
├── public/
│   └── index.html
└── README.md
```

## Flujo de la Aplicación
- El servidor `index.js` monta middleware `express.json()` y sirve estáticos desde `public/`.
- El router en `routes.js` maneja las rutas bajo `/api`.
- Los datos residen en `data.js` (array `tasks`) y se manipulan en memoria.
- La UI en `public/index.html` consume la API para listar y operar el CRUD.

## Componentes Principales
- `index.js`: arranque del servidor, JSON y estáticos, monta `/api`.
- `routes.js`: define endpoints `GET`, `POST`, `PUT`, `DELETE` para `tasks` y validaciones.
- `data.js`: contiene y exporta el array de tareas.
- `public/index.html`: interfaz básica para probar la API gráficamente.

## Decisiones de Diseño
- Datos en memoria para simplicidad (sin base de datos).
- Asignación de `id` como `tasks.length + 1` al crear.
- Respuestas y errores consistentes en JSON; códigos `200/201/400/404`.
- Validaciones mínimas de tipos y presencia de campos obligatorios.

## Publicación en GitHub
1. Crear repositorio vacío en GitHub.
2. En el directorio del proyecto:
```bash
git init
git add .
git commit -m "API de tareas inicial"
git branch -M main
git remote add origin https://github.com/<usuario>/<repo>.git
git push -u origin main
```
3. Incluye el enlace del repositorio en tu entrega.
