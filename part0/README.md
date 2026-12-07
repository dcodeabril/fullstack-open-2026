# Parte 0 — Fundamentos de las aplicaciones web

> Borrador didáctico preparado con asistencia de IA. Úsalo como referencia de estudio; antes de enviarlo, redacta y verifica tus propios diagramas para cumplir la política de autoría del curso.

Diagramas de referencia para los ejercicios 0.4–0.6.

## 0.4 — Nueva nota en la aplicación tradicional

```mermaid
sequenceDiagram
    participant B as Navegador
    participant S as Servidor

    B->>S: GET /notes
    S-->>B: HTML de la página
    B->>S: GET /main.css
    S-->>B: CSS
    B->>S: GET /main.js
    S-->>B: JavaScript
    B->>S: GET /data.json
    S-->>B: Notas en JSON
    Note over B: JavaScript crea la lista de notas en el DOM
    B->>S: POST /new_note (contenido del formulario)
    Note over S: El servidor guarda la nota
    S-->>B: HTTP 302 — redirigir a /notes
    B->>S: GET /notes
    S-->>B: HTML actualizado
    B->>S: GET /main.css y GET /main.js
    S-->>B: Recursos de la página
    B->>S: GET /data.json
    S-->>B: Lista actualizada en JSON
    Note over B: JavaScript vuelve a dibujar la lista
```

## 0.5 — Cargar la aplicación de una sola página (SPA)

```mermaid
sequenceDiagram
    participant B as Navegador
    participant S as Servidor

    B->>S: GET /spa
    S-->>B: HTML de la SPA
    B->>S: GET /main.css
    S-->>B: CSS
    B->>S: GET /spa.js
    S-->>B: JavaScript de la SPA
    Note over B: JavaScript inicia y pide los datos
    B->>S: GET /data.json
    S-->>B: Notas en JSON
    Note over B: JavaScript crea la lista en el DOM
```

## 0.6 — Crear una nota en la SPA

```mermaid
sequenceDiagram
    participant U as Usuario
    participant B as Navegador
    participant S as Servidor

    U->>B: Abre /spa
    B->>S: GET /spa
    S-->>B: HTML
    B->>S: GET /main.css y GET /spa.js
    S-->>B: CSS y JavaScript
    B->>S: GET /data.json
    S-->>B: Notas en JSON
    Note over B: JavaScript dibuja las notas
    U->>B: Escribe una nota y pulsa Save
    Note over B: El manejador evita el envío tradicional, crea la nota,<br/>la agrega a la lista y actualiza el DOM
    B->>S: POST /new_note_spa (JSON: content y date)
    S-->>B: HTTP 201 Created
    Note over B: La página no se recarga ni hace otra solicitud
```
