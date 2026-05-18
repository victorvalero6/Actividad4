# MovieStream – MongoDB Document Model

## Colecciones resultantes

El modelo relacional original tiene ~7 tablas (MOVIE, GENRE, MOVIE_GENRE, CAST, MOVIE_CAST, CUSTOMER, CUSTSALES). En MongoDB quedaron **2 colecciones principales**:

| Colección | Documentos | Estrategia |
|-----------|-----------|------------|
| `movies` | Películas con géneros, cast y crew embebidos | Embed |
| `users` | Clientes con historial de vistas embebido | Embed + denormalized ref |

---

## Colección `movies`

```json
{
  "_id": ObjectId("..."),
  "movie_id": 2,
  "title": "Inception",
  "year": 2010,
  "runtime": 148,
  "list_price": 4.99,
  "summary": "A thief who steals corporate secrets...",
  "image_url": "https://...",
  "opening_date": "2010-07-16",
  "views": 9230,
  "budget": 160000000,
  "gross": 836836967,
  "genres": ["Action", "Adventure", "Sci-Fi"],
  "cast": [
    { "name": "Leonardo DiCaprio", "character": "Cobb" },
    { "name": "Joseph Gordon-Levitt", "character": "Arthur" }
  ],
  "crew": [
    { "job": "Director", "names": ["Christopher Nolan"] }
  ],
  "createdAt": ISODate("..."),
  "updatedAt": ISODate("...")
}
```

### Decisiones de diseño – `movies`

**Géneros embebidos como array de strings**
- Original: tabla `GENRE` + tabla intermedia `MOVIE_GENRE` (N:M)
- Decisión: Embeber los nombres directamente en el array `genres`
- Razón: Los géneros son un catálogo fijo de 25 valores que casi nunca cambia. No existe una pantalla donde se listen "todas las películas de un género" con datos adicionales del género mismo más allá del nombre. Si cambiara el nombre de un género habría que actualizar muchos documentos, pero esto es un evento extremadamente raro.
- Trade-off aceptado: Actualizar el nombre de un género requiere un `updateMany`. Se asume que los géneros son estables.

**Cast embebido como array de subdocumentos**
- Original: tabla `CAST/ACTOR` + tabla `MOVIE_CAST` (N:M)
- Decisión: Embeber `{name, character}` directamente en el documento de película
- Razón: La consulta más frecuente es "dame esta película con su elenco". Separar actores en su propia colección requeriría un $lookup cada vez. Los actores no tienen perfil propio en este dominio (no hay ruta `/actors/:id`).
- Trade-off aceptado: No podemos consultar "todas las películas de un actor" eficientemente sin un índice en `cast.name`. Se agregó ese índice si fuera necesario.

**Crew embebido**
- Misma lógica que cast. Solo se guarda el director en este modelo simplificado.

---

## Colección `users`

```json
{
  "_id": ObjectId("..."),
  "cust_id": 1011,
  "username": "nolan_fan",
  "email": "nolan@example.com",
  "full_name": "Alex Chen",
  "country": "Canada",
  "gender": "M",
  "age": 26,
  "watchHistory": [
    {
      "movie_id": 2,
      "movie_title": "Inception",
      "watched_at": ISODate("2024-03-15T00:00:00Z"),
      "rating": 5,
      "device": "mac"
    },
    {
      "movie_id": 3,
      "movie_title": "The Dark Knight",
      "watched_at": ISODate("2024-04-02T00:00:00Z"),
      "rating": 5,
      "device": "tv"
    }
  ],
  "createdAt": ISODate("..."),
  "updatedAt": ISODate("...")
}
```

### Decisiones de diseño – `users`

**Watch history embebida con denormalización parcial**
- Original: tabla separada `CUSTSALES` con `cust_id` y `movie_id` como llaves foráneas
- Decisión: Embeber el historial dentro del usuario, con `movie_title` denormalizado
- Razón: El acceso principal es "dame el perfil del usuario con su historial". Un JOIN a `custsales` en SQL equivale a un $lookup costoso en MongoDB. Al embeberlo, un solo `find()` retorna todo.
- `movie_title` denormalizado: Se duplica el título para evitar un $lookup a `movies` al mostrar el historial. Si cambia el título de una película, hay que actualizarlo en los historiales (raro en la práctica).
- Límite de 50 entradas con `$slice`: El operador `$slice: -50` al hacer `$push` garantiza que el array no crece indefinidamente, evitando documentos gigantes.
- Trade-off aceptado: Si el historial de un usuario fuera masivo (miles de entradas), esto sería problemático. Para ese caso habría que separar en una colección `watchEvents`. Para el dominio de MovieStream con usuarios casuales, 50 entradas es suficiente.

---

## Resumen de decisiones

| Relación original | Estrategia NoSQL | Por qué |
|---|---|---|
| MOVIE → GENRE (N:M via MOVIE_GENRE) | Embed como array de strings en movie | Géneros son catálogo estático, acceso siempre desde película |
| MOVIE → CAST (N:M via MOVIE_CAST) | Embed como subdocumentos en movie | Cast siempre se consulta junto a la película |
| MOVIE → CREW (N:M via MOVIE_CREW) | Embed como subdocumentos en movie | Idem |
| CUSTOMER → CUSTSALES (1:N) | Embed en user con límite $slice:50 | Historial se accede siempre con el usuario |
| CUSTSALES → MOVIE (referencia) | Denormalizar movie_title en el subdocumento | Evitar $lookup al mostrar historial |

## Consultas que se vuelven más fáciles
- Obtener una película completa con géneros, cast y crew: `Movie.findById(id)` → 1 query
- Obtener un usuario con todo su historial: `User.findById(id)` → 1 query
- Filtrar películas por género: `Movie.find({ genres: 'Action' })`

## Consultas que se vuelven más difíciles
- "Todas las películas de Leonardo DiCaprio": requiere `Movie.find({ 'cast.name': 'Leonardo DiCaprio' })` — funciona pero no tan natural como en SQL
- "Usuarios que vieron esta película": requiere buscar en arrays embebidos `User.find({ 'watchHistory.movie_id': 2 })`
- Estadísticas globales de vistas por género: requiere `$unwind` + `$group` en aggregation pipeline
