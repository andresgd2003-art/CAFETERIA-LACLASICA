# Registro de Desarrollo - Cafetería "La Clásica"

## Fase 1: Inicio del Proyecto

- **Fecha:** 2025-10-27
- **Acción:** Creación del archivo de registro de desarrollo.
- **Descripción:** Se inicia el proyecto de creación de la página web para la cafetería "La Clásica". Este archivo servirá como bitácora de desarrollo, documentando todos los pasos, decisiones y errores encontrados durante el proceso.

## Fase 2: Configuración Técnica

- **Fecha:** 2025-10-27
- **Acción:** Configuración de la estructura del proyecto.
- **Descripción:**
    - Se creó el directorio principal del proyecto en `C:\Users\user\cafeteria-la-clasica`.
    - Se movió el archivo `desarrollo.md` a la raíz del proyecto.
    - Se crearon los directorios `src` (para JavaScript) y `assets/images` (para imágenes).
    - Se creó el archivo `index.html` con la estructura base, incluyendo la configuración de Tailwind CSS y las librerías de GSAP desde un CDN.
    - Se creó el archivo `src/app.js`, el cual contendrá la lógica de las animaciones.
    - Se copiaron las 13 imágenes proporcionadas a la carpeta `assets/images`.

## Fase 3: Desarrollo de Componentes (HTML + Tailwind)

- **Fecha:** 2025-10-27
- **Acción:** Creación de la estructura visual de la página.
- **Descripción:**
    - Se añadió la barra de navegación (`Navbar`) fija en la parte superior.
    - Se implementó la sección principal (`Hero`) con una imagen de fondo y texto centrado.
    - Se creó la sección de `Menú` con una cuadrícula de 4 columnas para mostrar los 8 productos.
    - Se añadió la sección de `Info General` con información sobre la filosofía de la cafetería, ubicación y horario.
    - Se implementó el `Footer` con enlaces a redes sociales y derechos de autor.

## Fase 4: Implementación de Animaciones (JavaScript + GSAP)

- **Fecha:** 2025-10-27
- **Acción:** Implementación de animaciones y efectos visuales.
- **Descripción:**
    - Se añadió el código JavaScript en `src/app.js` para animar la aparición de los títulos de las secciones y los elementos del menú al hacer scroll.
    - Se implementó un efecto `hover` en los elementos del menú para que la imagen se incline y escale ligeramente al pasar el ratón por encima.

## Fase 5: Responsividad y Despliegue

- **Fecha:** 2025-10-27
- **Acción:** Mejora de la responsividad y preparación para el despliegue.
- **Descripción:**
    - Se añadió un menú de hamburguesa para la navegación en dispositivos móviles.
    - Se implementó el código JavaScript necesario para mostrar y ocultar el menú móvil.

## Fase 6: Ajustes y Mejoras

- **Fecha:** 2025-10-27
- **Acción:** Aplicación de ajustes y mejoras basadas en la retroalimentación del usuario.
- **Descripción:**
    - Se añadió una superposición oscura a la sección principal (`Hero`) para mejorar el contraste del texto.
    - Se aumentó el tamaño del logo en la barra de navegación.
    - Se añadió una dirección genérica a la barra de navegación y a la sección de información.
    - Se añadió una nueva sección con un mapa de Google Maps embebido.
    - Se actualizaron los enlaces de las redes sociales en el pie de página para que apunten a los sitios reales.
    - Se añadió el precio de `$50` a cada producto del menú.
    - Se mejoró el diseño del menú en dispositivos móviles, cambiando a un formato de lista con la imagen a la izquierda y la descripción a la derecha.

## Fase 7: Ajustes Finales

- **Fecha:** 2025-10-27
- **Acción:** Ajustes finales de diseño.
- **Descripción:**
    - Se modificó el logo en la barra de navegación para que sea un círculo perfecto.

## Fase 8: Nuevas Funcionalidades

- **Fecha:** 2025-10-27
- **Acción:** Añadir sección de reseñas de clientes.
- **Descripción:**
    - Se ha añadido una nueva sección de "Reseñas" para mostrar los testimonios de los clientes.
    - Cada reseña incluye una calificación con estrellas, el comentario del cliente y su nombre.

## Fase 9: Reordenamiento de Secciones

- **Fecha:** 2025-10-27
- **Acción:** Reordenar las secciones de la página.
- **Descripción:**
    - Se ha movido la sección de "Reseñas" para que aparezca antes de la sección del "Mapa".

## Fase 10: Mejoras de Interacción

- **Fecha:** 2025-10-27
- **Acción:** Mejorar la interacción del menú móvil.
- **Descripción:**
    - Se ha implementado una animación de despliegue y cierre para el menú móvil utilizando GSAP.
    - El menú móvil ahora se cierra automáticamente al seleccionar una de las opciones.

## Fase 11: Mejora de la Sección Hero

- **Fecha:** 2025-10-27
- **Acción:** Mejorar la integración del texto y la animación en la sección Hero.
- **Descripción:**
    - Se eliminó el overlay oscuro de la sección Hero.
    - Se añadió una sombra de texto para mejorar la legibilidad del título y el eslogan.
    - Se implementó una animación de revelado por caracteres para el título principal utilizando GSAP y SplitType.

## Fase 12: Ajuste Final del Hero

- **Fecha:** 2025-10-27
- **Acción:** Re-aplicar un filtro sutil a la sección Hero.
- **Descripción:**
    - Se ha vuelto a añadir un overlay oscuro a la sección Hero, pero con una opacidad más sutil (`opacity-25`) para mejorar el contraste del texto sin oscurecer demasiado la imagen de fondo.

## Fase 13: Ajustes de Texto

- **Fecha:** 2025-10-27
- **Acción:** Justificar texto de la sección "Nuestra Filosofía".
- **Descripción:**
    - Se ha justificado el texto del párrafo de la sección "Nuestra Filosofía" para mejorar su apariencia visual.

## Fase 14: Implementación de Animaciones Adicionales

- **Fecha:** 2025-10-27
- **Acción:** Implementar animaciones adicionales para mejorar la experiencia de usuario.
- **Descripción:**
    - **Preloader Optimizado:** Se añadió un preloader con el logo de la cafetería que se desvanece suavemente al cargar la página.
    - **Scroll Suave y Natural:** Se implementó un desplazamiento suave al hacer clic en los enlaces de navegación, utilizando GSAP ScrollToPlugin.
    - **Efecto de "Revelado" Sutil:** Se ajustaron las animaciones de aparición para los títulos de sección (`h2`) y los elementos del menú (`.menu-item`), haciéndolas más rápidas y sutiles. También se aplicó un efecto similar a las tarjetas de reseñas (`.review-item`).
    - **Transformación del Icono del Menú:** Se modificó la estructura SVG del icono de hamburguesa para permitir una animación de transformación a una "X" al abrir el menú móvil y viceversa.
    - **Efecto "Pulso" al Tocar:** Se añadió un efecto de escala sutil (`scale: 0.95` a `scale: 1`) a los elementos interactivos (tarjetas de menú y enlaces del footer) al ser tocados o clickeados, proporcionando feedback visual.

## Fase 15: Corrección de Bug en Navbar y Reimplementación de Animación

- **Fecha:** 2025-10-27
- **Acción:** Corrección de un bug en la funcionalidad de la navbar móvil y reimplementación de la animación del icono de hamburguesa.
- **Descripción:**
    - Se identificó un bug donde la navbar móvil no se desplegaba correctamente debido a un conflicto en la implementación de la animación del icono de hamburguesa.
    - Se revirtió temporalmente la lógica del menú de hamburguesa en `src/app.js` para que simplemente alternara la clase `hidden` en el `mobileMenu`.
    - Se revirtió el cambio en `index.html` para el `mobile-menu` div, añadiendo de nuevo la clase `hidden`.
    - **Reimplementación de Animación del Menú Móvil:** Se reintrodujo la animación de despliegue y cierre para el menú móvil (`menuTimeline`) utilizando GSAP, para que el despliegue y cierre sean suaves y animados.

## Fase 16: Aplicación de Solución para Navbar Móvil

- **Fecha:** 2025-10-27
- **Acción:** Aplicación de la solución para el problema de la navbar móvil.
- **Descripción:**
    - Se corrigió la ruta del archivo `app.js` en `index.html` de `src/app.js` a `app.js`.
    - Se corrigió el orden de carga de los scripts en `index.html`, moviendo todas las etiquetas `<script>` al final del `<body>` y asegurando que la librería principal de GSAP (`gsap.min.js`) se cargue antes que sus plugins (`ScrollTrigger`, `ScrollToPlugin`) y `SplitType`.
    - Se eliminaron las referencias a `SplitType` y `ScrollToPlugin` del `<head>` de `index.html`.

## Fase 17: Corrección Final de Animación de Navbar

- **Fecha:** 2025-10-27
- **Acción:** Corrección final de la animación de la navbar móvil.
- **Descripción:**
    - Se actualizó el archivo `src/app.js` para incluir la lógica de animación tanto para el menú móvil (`menuTimeline`) como para el icono de hamburguesa (`hamburgerTimeline`), asegurando que ambas animaciones se disparen de forma sincronizada.

## Fase 18: Implementación de Animaciones de Scroll Adicionales

- **Fecha:** 2025-10-27
- **Acción:** Añadir más animaciones que se activan con el scroll para mejorar la experiencia de usuario.
- **Descripción:**
    - Se utilizó GSAP y ScrollTrigger para implementar las siguientes animaciones:
        - **Títulos de sección:** Los títulos de las secciones (`h2`) ahora se deslizan desde la izquierda cuando aparecen en la pantalla.
        - **Sección "Nosotros":**
            - Las imágenes de esta sección se deslizan desde los lados (izquierda y derecha).
            - El texto de la descripción aparece con un efecto de desvanecimiento.
        - **Tarjetas de Reseñas:** Las tarjetas de reseñas ahora aparecen con un efecto de desvanecimiento y escalado.
        - **Pie de página:** Los elementos del pie de página (texto y enlaces) aparecen con un efecto de desvanecimiento.
    - Se actualizó el archivo `app.js` con el nuevo código para estas animaciones.

## Fase 19: Implementación de Animaciones de Menú Sofisticadas

- **Fecha:** 2025-10-27
- **Acción:** Mejorar las animaciones de la sección de menú para que sean más dinámicas y variadas.
- **Descripción:**
    - Se modificó la animación de los elementos del menú (`.menu-item`) en el archivo `app.js`.
    - En lugar de que todos los elementos aparezcan de la misma manera, ahora alternan la dirección de la animación.
    - Los elementos pares se deslizan desde la izquierda y los elementos impares se deslizan desde la derecha.
    - Esto se logró iterando sobre cada elemento del menú y aplicando una animación diferente basada en su índice.

## Fase 20: Mejora de los Botones de Redes Sociales

- **Fecha:** 2025-10-27
- **Acción:** Convertir los iconos de redes sociales en el pie de página en botones con texto.
- **Descripción:**
    - Se modificó el pie de página en el archivo `index.html`.
    - Los iconos de Facebook e Instagram se han convertido en botones que incluyen el texto "Síguenos en Facebook" y "Síguenos en Instagram".
    - Los botones utilizan la paleta de colores del sitio web (`clasica-beige` y `clasica-dark`) y tienen un efecto de inversión de color al pasar el ratón sobre ellos.

## Fase 21: Añadir Botones a la Portada

- **Fecha:** 2025-10-27
- **Acción:** Añadir botones de "Ver Menú" y redes sociales a la sección principal (portada).
- **Descripción:**
    - Se modificó la sección del "hero" en el archivo `index.html`.
    - Se añadió un botón principal "Ver Menú" que dirige a la sección de menú.
    - Se añadieron los botones de "Síguenos en Facebook" y "Síguenos en Instagram" debajo del botón principal.
    - Los botones se diseñaron para ser visualmente atractivos y coherentes con la paleta de colores del sitio.