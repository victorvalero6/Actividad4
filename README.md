# MovieStream – MongoDB

Aplicación web CRUD para el dominio MovieStream, migrado de Oracle relacional a MongoDB documental. Incluye modelo documental justificado, datos de prueba, y una interfaz web funcional.

## Demo en vivo

🔗 **URL pública:** *(agregar después del deploy en Render)*

## Screenshot

*(agregar captura de pantalla después de correr localmente)*

## Qué hace

- **Películas:** listar, buscar por título o filtrar por género, ver detalle, crear, editar y eliminar. Incluye géneros y elenco embebidos.
- **Usuarios:** listar, buscar, crear, editar y eliminar. Cada usuario tiene un historial de vistas embebido que se puede agregar y eliminar individualmente.
- **Relaciones visibles:** al agregar una vista se referencia la película y se denormaliza el título; al eliminar géneros de una película se actualiza directamente el documento sin tablas intermedias.

## Stack

| Capa | Tecnología | Por qué |
|------|-----------|---------|
| Runtime | Node.js | Ubicuo, buen driver oficial de MongoDB |
| Framework | Express | Mínimo, sin opiniones sobre estructura |
| Base de datos | MongoDB Atlas (M0 free) | Tier gratuito, conexión directa desde Render |
| ODM | Mongoose | Validación de esquema, abstracción de queries |
| Vistas | EJS | Server-side rendering simple, sin build step |
| Hosting | Render | Free tier para Node.js, zero-config deploy |

## Correrlo desde cero

### 1. Requisitos previos

- Node.js 18+
- Cuenta en [MongoDB Atlas](https://cloud.mongodb.com) (gratis)

### 2. Clonar e instalar

```bash
git clone <tu-repo>
cd moviestream-mongodb
npm install
```

### 3. Configurar variables de entorno

```bash
cp .env.example .env
```

Edita `.env` y agrega tu connection string de MongoDB Atlas:

```
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/moviestream?retryWrites=true&w=majority
PORT=3000
```

### 4. Poblar la base de datos

```bash
npm run seed
```

Esto crea:
- 22 películas con géneros, elenco y crew embebidos
- 15 usuarios con historial de vistas aleatorio (2-8 películas por usuario)

### 5. Correr la app

```bash
npm start
# o en modo desarrollo:
npm run dev
```

Abre http://localhost:3000

## Deploy en Render

1. Sube el código a un repositorio público en GitHub
2. En [Render](https://render.com), crea un nuevo **Web Service** apuntando a tu repo
3. Configura:
   - **Build command:** `npm install`
   - **Start command:** `npm start`
   - **Environment variable:** `MONGODB_URI` con tu connection string de Atlas
4. Deploy. Render te da una URL pública automáticamente.

## Modelo documental

Ver [`MODEL.md`](./MODEL.md) para el diseño completo de colecciones y justificación de cada decisión (embed vs. reference, dirección de las referencias, trade-offs).

## Reflexión

Ver [`REFLECTION.md`](./REFLECTION.md) para las respuestas a las preguntas de reflexión sobre el proceso de modelado y los trade-offs descubiertos durante la implementación.

## Colecciones en MongoDB

```
movies   → 22 documentos (géneros, cast, crew embebidos)
users    → 15 documentos (watchHistory embebido, max 50 entradas)
```
