# Reflexión – MovieStream con MongoDB

## 1. Volviendo a empezar

Si rediseñara el modelo desde cero, cambiaría la forma en que manejo el historial de vistas de los usuarios.

Al principio decidí embeberlo en el documento del usuario con `$slice: -50`, lo cual funcionó bien para el CRUD básico. Pero cuando quise agregar una funcionalidad simple — "¿cuántas veces se ha visto esta película en total?" — me di cuenta de que tendría que hacer un aggregation pipeline con `$unwind` sobre todos los documentos de usuarios, en lugar de simplemente hacer `SELECT COUNT(*) FROM custsales WHERE movie_id = X`. Eso me hubiera costado una fracción de segundo en SQL; en MongoDB, dependiendo del tamaño de la base, puede ser una operación costosa sin índices especiales.

Lo que me faltaba al inicio era saber desde qué ángulo se accede más frecuentemente a los datos de vistas: ¿desde el usuario ("muéstrame lo que vi"), o desde la película ("¿quién vio esta peli?"), o desde el tiempo ("¿qué se vio esta semana?")? Al no tener claridad en eso, elegí optimizar solo el primer caso (desde el usuario), sacrificando los otros dos.

Si lo volviera a hacer, probablemente crearía una colección separada `watchEvents` para las interacciones con alta frecuencia de escritura, y mantendría solo los últimos 5 registros embebidos en el usuario como "caché de actividad reciente".

---

## 2. La conversación con el modelo

La operación más incómoda fue eliminar una entrada del historial de vistas.

En SQL sería: `DELETE FROM custsales WHERE cust_id = X AND movie_id = Y`

En MongoDB, como el historial está embebido, tuve que usar `$pull` sobre el array:
```javascript
User.findByIdAndUpdate(id, {
  $pull: { watchHistory: { movie_id: Number(movie_id) } }
})
```

Esto se siente extraño porque no estás eliminando un documento, sino mutando un subdocumento dentro de otro documento. Además, si el mismo usuario vio la misma película dos veces (que es un caso válido), `$pull` elimina **todas** las entradas con ese `movie_id`, no solo la más reciente. Para resolver eso correctamente necesitaría usar `movie_id` + `watched_at` como clave compuesta, o cambiar el diseño para usar `_id` en los subdocumentos.

También noté que agregar una vista requirió dos queries: primero busco el `movie_id` en la colección `movies` para obtener el título (necesito denormalizarlo), y luego hago el `$push`. En SQL hubiera sido un solo `INSERT INTO custsales` — la tabla ya tiene la FK y el JOIN se resuelve en la lectura, no en la escritura.

¿Era inherente a NoSQL o a cómo modelé? Ambas cosas. El `$pull` con limitaciones es inherente al modelo de arrays embebidos. La necesidad de dos queries al agregar una vista es consecuencia directa de mi elección de denormalizar el título.

---

## 3. La pregunta honesta

Para el dominio específico de MovieStream, **el modelo relacional original es probablemente mejor**.

Esta es mi evaluación honesta, construida durante la implementación:

**Dónde NoSQL sí ganó:**
- Leer una película completa con géneros y cast: `Movie.findById(id)` → 1 query, sin JOINs, sin N+1. Esto se sintió limpio y rápido.
- Leer el perfil de un usuario con su historial: igual, 1 query.
- El esquema flexible me permitió agregar campos en el seed sin migraciones.

**Dónde NoSQL perdió:**
- Cualquier consulta cruzada entre colecciones — "películas vistas por usuarios de México", "géneros más populares esta semana" — requirió aggregation pipelines que son más complejos de escribir que JOINs en SQL.
- La integridad referencial no existe. Puedo eliminar una película y los historiales de usuarios seguirán apuntando a ese `movie_id` sin error. En Oracle, una FK lo hubiera impedido.
- El `$pull` con arrays embebidos para eliminar subdocumentos tiene comportamiento no intuitivo cuando hay duplicados.
- Actualizar el título de una película requiere actualizarlo también en todos los `watchHistory` de todos los usuarios. En SQL hubiera sido automático por FK.

MovieStream es fundamentalmente un dominio con muchas relaciones N:M (películas-géneros, películas-actores, usuarios-películas), consultas analíticas frecuentes (¿qué géneros prefiere este usuario?, ¿cuál es la película más vista?), y donde la integridad referencial importa. Eso es exactamente el terreno donde SQL brilla.

Lo que cambia la ecuación a favor de MongoDB sería si: los datos fueran altamente variables en estructura (algunas películas con 50 campos, otras con 3), o si la escala fuera tan masiva que los shards de MongoDB fueran necesarios. Para una plataforma de streaming mediana con millones de usuarios, Postgres bien indexado hubiera sido suficiente y más mantenible.

Mi conclusión: usé MongoDB para aprender sus trade-offs, y aprendí que no es la bala de plata que a veces se presenta. El modelo documental brilla cuando tus datos naturalmente viajan juntos; cuando tienes relaciones ricas y consultas analíticas variadas, el modelo relacional sigue siendo la mejor opción.
