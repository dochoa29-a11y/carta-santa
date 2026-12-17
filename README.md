# 🎅🏻 Carta de Navidad para Santa

Página web interactiva hecha en HTML, CSS y JavaScript, sin librerías ni pasos de compilación.

## Recorrido

1. **Portada: ¡Hola, Santa!** Fondo rosado, dos cascanueces que se balancean, esferas y copos que caen, y el botón «Abrir mi carta».
2. **La carta inicial.** Siete pergaminos que se desenrollan uno por uno, con escritura letra por letra y una pluma que sigue el texto. Hay botones para *Escribir más rápido*, *Mostrar todo*, *Anterior* y *Continuar*. Al terminar, la galleta de jengibre señala el botón «Mi wishlist».
3. **Instrucciones de la lista de deseos.** Un pergamino con las 6 instrucciones numeradas e ilustradas, y el botón «Descubrir mis regalos».
4. **Wishlist.** Once regalos en dos columnas (una en el celular) y, al final, los dos regalos obligatorios. Cada tarjeta tiene un botón «Marcar conseguido»: Santa lleva su lista y el progreso se guarda en su navegador.

## Estructura

```
carta-navidad-web/
├── index.html              ← estructura de las 4 pantallas
├── css/styles.css          ← todo el diseño, las animaciones y el responsive
├── js/data.js              ← TODO el contenido: carta, instrucciones, regalos, precios y enlaces
├── js/main.js              ← la lógica: navegación, escritura, catálogo
└── assets/
    ├── decorations/        ← adornos recortados de BRIEFING Y DISEÑO (.webp con transparencia)
    └── images/
        ├── regalos/        ← fotos de los 13 regalos (11 del Word de la wishlist + 2 agregados después)
        └── compartir.jpg   ← imagen de vista previa para WhatsApp
```

**Para cambiar un texto, un precio o un enlace**, edita solo `js/data.js`. Los regalos sin enlace tienen `link: null` (no se muestra ningún botón). Para agregar uno, reemplázalo por:

```js
link: { url: 'https://…', label: 'Ver en la tienda' },
```

## Ver la página en tu computador

No basta con hacer doble clic en `index.html`, porque algunos navegadores bloquean ciertas funciones cuando abres el archivo directamente. Usa un servidor local. Abre una terminal en esta carpeta y ejecuta:

```powershell
python -m http.server 8642
```

Luego abre <http://localhost:8642> en el navegador. Para probar la vista de celular, presiona F12 y activa el modo de dispositivo (Ctrl+Shift+M).

> La página usa Google Fonts (**Cookie** para los títulos y **Mali** para el texto), así que necesita internet para mostrar esas letras. Sin conexión usa tipografías de respaldo.

## Publicar en GitHub Pages (solo cuando lo apruebes)

1. Crea un repositorio nuevo en GitHub, por ejemplo `carta-santa`.
2. Sube **el contenido** de la carpeta `carta-navidad-web` (no la carpeta en sí) a la raíz del repositorio. `index.html` debe quedar en la raíz.
3. En el repositorio, ve a **Settings → Pages**. En *Source* elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`. Guarda.
4. Después de uno o dos minutos, la página estará en `https://TU-USUARIO.github.io/carta-santa/`.
5. Para que la vista previa de WhatsApp muestre la imagen, cambia en `index.html` la línea `og:image` por la dirección completa:
   `https://TU-USUARIO.github.io/carta-santa/assets/images/compartir.jpg`

Todas las rutas son relativas, así que imágenes, estilos y scripts funcionan igual en GitHub Pages. El archivo `.nojekyll` evita que GitHub procese los archivos.

## Accesibilidad y rendimiento

- Con «reducir movimiento» activado en el dispositivo, se apagan las animaciones decorativas y la carta se muestra completa, sin escritura.
- Los lectores de pantalla reciben el texto completo de cada pergamino.
- Las imágenes están en WebP (todos los recursos pesan menos de 1 MB) y las fotos del catálogo cargan en diferido.
- Las animaciones se pausan cuando la pestaña no está visible.
