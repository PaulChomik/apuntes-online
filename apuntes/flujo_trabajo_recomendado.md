Flujo de funcionamiento

index.html (inicio)

Carga partials/navbar.html y partials/footer.html.

Usa data/lenguajes.json para mostrar botones de lenguajes.

Ejemplo de lenguajes.json:

[
  {"nombre": "Python", "ruta": "pages/python/index.html"},
  {"nombre": "JavaScript", "ruta": "pages/javascript/index.html"}
]


pages/python/index.html

Carga partials/navbar.html y partials/footer.html.

Usa data/python.json para generar la lista de temas.

Ejemplo de python.json:

[
  {"titulo": "Bucles", "archivo": "temas/bucles.html"},
  {"titulo": "Funciones", "archivo": "temas/funciones.html"}
]


pages/python/temas/bucles.html

Muestra el código directamente o lo carga desde code/python/bucles.py con fetch().

💡 Ventajas de esta estructura

✅ Escalable: podés agregar nuevos lenguajes o temas sin romper nada.
✅ Ordenada: cada tipo de contenido tiene su lugar (HTML, CSS, JSON, código).
✅ Automatizable: tus scripts JS pueden recorrer /data y /code para generar contenido.
✅ Compatible con GitHub Pages: todo es estático (HTML, CSS, JS, JSON, archivos de texto).

🔧 Tips finales

Usá rutas relativas (por ejemplo, ../partials/navbar.html) para que todo funcione tanto localmente como en GitHub Pages.

Siempre mantené el mismo patrón de nombres (ej. python.json = pages/python/ = code/python/).

Si crece mucho, podrías luego migrar fácilmente a un generador como Jekyll o Eleventy, manteniendo esta misma estructura base.

correr el server en python
python -m http.server
