# Videos de CV/Bio — para Juan Pablo

Componente preparado en `marsce`. No se editó `index.html`, `style.css`, CV/Bio ni las ramas del resto del equipo. Tampoco se hizo commit, push o merge.

## Ver la propuesta

Abrir `more-about-me-preview.html` desde la raíz del repositorio. Es una página de demostración independiente; su resumen de CV/Bio sólo sirve para mostrar la posición y probar los botones. No reemplaza al HOME.

## Integrar en el HOME

1. Incorporar los archivos de esta propuesta mediante un Pull Request del equipo. No es necesario trabajar en la rama de otra persona.
2. Dentro de `<head>` de `index.html`, después de `style.css`, añadir:

```html
<link rel="stylesheet" href="components/more-about-me/more-about-me.css">
```

3. Copiar el contenido de `components/more-about-me/section.html` y pegarlo **dentro de `<section class="bio" id="bio">`**, después de `</figure>` de `.bio__foto` y antes del `</section>` que cierra CV/Bio. Queda después de la biografía/foto y antes de las colecciones Heme aquí y Cartografías.

```html
<section class="bio" id="bio">
  <div class="bio__contenido">…contenido existente…</div>
  <figure class="bio__foto">…foto existente…</figure>

  <!-- Pegar AQUÍ el bloque completo de section.html -->
</section>
<!-- Heme aquí y Cartografías continúan después -->
```

Los puntos suspensivos del ejemplo explican la ubicación; no se deben pegar en el HOME.

## Idiomas

No añadir otro script. El HOME actual usa `.idioma button`, `data-idioma="en|es"` y `data-texto="en|es"`. El componente respeta esos atributos. Los títulos de los videos y los dos textos personales de Shelly cambian con el único selector original de CV/Bio. El bloque de videos no tiene título ni selector propios y no muestra textos auxiliares de Instagram. El idioma inicial es inglés, igual que el HOME actual.

El HTML debe estar insertado antes de que se ejecute el script de idiomas que ya está al final de `index.html`; pegar el bloque estático en la ubicación indicada cumple eso.

## Diseño y archivos

- Tres tarjetas verticales en computadora y tablet; una columna en pantallas de hasta 640 px.
- Los títulos están centrados bajo sus carátulas. Los videos son una continuación de CV/Bio, sin un encabezado separado.
- Las fotos y títulos son enlaces al video de Instagram correspondiente en otra pestaña.
- Las imágenes son las carátulas públicas originales, guardadas localmente. No se recortaron ni se añadió una reproducción automática.
- Los estilos usan el prefijo `.bio-more` y las variables del HOME, con valores de respaldo. El bloque ocupa una fila completa del grid de CV/Bio.
- `sources.json` registra la procedencia de cada imagen.

Para revisar antes de publicar: pulsar Español desde CV/Bio, comprobar los tres títulos en español; volver a English y comprobar los tres títulos en inglés; abrir los tres enlaces y comprobar el diseño en móvil.

Los dos textos personales aparecen debajo de los videos, dentro del mismo bloque. Se conserva el español proporcionado por Shelly y se incluye una traducción al inglés. En computadora ambos textos están justificados y apilados en la columna izquierda; la foto de Shelly ocupa la columna derecha. En tablet pequeña y móvil las columnas se apilan.

Las tres carátulas ahora usan archivos originales de Instagram a 1080 × 1920 px (`*-hd.jpg`), sin reescalado artificial. La foto completa es `images/shelly-reflections-hd.jpg` (3072 × 4096 px). Actualizar el bloque HTML y la hoja CSS al integrar esta revisión.

Revisión de encuadre y lectura: las carátulas visibles son ahora los archivos `*-closeup.png` proporcionados por Sofía, con un encuadre más cercano. Se conservaron también los originales HD. El primer texto tiene dos párrafos en ambos idiomas; una línea y espacio separan los dos textos, y el conjunto se centra verticalmente junto a la foto.
