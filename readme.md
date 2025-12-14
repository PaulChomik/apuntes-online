📦 mi-sitio/
│
├── index.html                     ← Página principal (inicio)
│
├── css/
│   ├── style.css                  ← Estilos generales del sitio
│   ├── home.css                   ← Estilos específicos del inicio (opcional)
│   └── temas/                     ← Estilos por lenguaje (si los necesitás)
│       ├── python.css
│       └── javascript.css
│
├── js/
│   ├── main.js                    ← JS general (por ejemplo, efectos globales)
│   ├── include.js                 ← Script para cargar navbar/footer
│   └── generarListas.js           ← Script para leer JSON y generar contenido
│
├── partials/
│   ├── navbar.html                ← Barra de navegación
│   └── footer.html                ← Pie de página
│
├── data/                          ← “Base de datos” JSON
│   ├── lenguajes.json             ← Lista de lenguajes (para la página principal)
│   ├── python.json                ← Temas del lenguaje Python
│   ├── javascript.json            ← Temas del lenguaje JavaScript
│   └── ...                        ← Un JSON por lenguaje
│
├── assets/                        ← Recursos estáticos
│   ├── img/                       ← Imágenes y logos
│   └── icons/                     ← Íconos o SVG
│
├── code/                          ← Ejemplos de código crudo
│   ├── python/
│   │   ├── bucles.py
│   │   ├── funciones.py
│   │   └── listas.py
│   └── javascript/
│       ├── arrays.js
│       └── funciones.js
│
├── pages/                         ← Páginas por lenguaje
│   ├── python/
│   │   ├── index.html             ← Página principal del lenguaje
│   │   └── temas/                 ← Subpáginas (si querés dividir más)
│   │       ├── bucles.html
│   │       ├── funciones.html
│   │       └── listas.html
│   └── javascript/
│       ├── index.html
│       └── temas/
│           ├── arrays.html
│           └── funciones.html
│
└── README.md                      ← Descripción del proyecto

run server in python, in the container folder of the index.html file:

python -m http.server