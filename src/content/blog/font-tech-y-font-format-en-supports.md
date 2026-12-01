---
title: "font-tech() y font-format() en @supports de CSS"
description: "Con font-tech() y font-format() puedes usar @supports para saber si el navegador soporta una tecnología o un formato de fuente, como COLRv1 o WOFF2."
pubDate: 2026-12-02
tags:
  - CSS
  - TIL
ogImage: "https://baumannzone-dev-og.vercel.app/api/og?title=font-tech()%20y%20font-format()%20en%20%40supports%20de%20CSS&tags=CSS,TIL"
relatedPosts:
  - "la-sintaxis-secreta-de-of-s-en-nth-child-que-probablemente-estas-ignorando"
  - "text-box-en-css-recorta-el-espacio-sobrante-del-texto"
published: false
---

Hasta hace unos 20 minutos no sabía que `@supports` podía comprobar algo más que propiedades y [selectores](/blog/la-sintaxis-secreta-de-of-s-en-nth-child-que-probablemente-estas-ignorando/). Tiene dos funciones pensadas para tipografía: `font-tech()`, que pregunta si el navegador soporta una tecnología de fuentes, y `font-format()`, que pregunta si soporta un formato de archivo. 🤯

## font-tech()

Recibe el nombre de una tecnología de fuentes y la condición se cumple si el navegador sabe manejarla. Por ejemplo, para mostrar un aviso solo cuando hay soporte de paletas de color (`palettes`, las que se controlan con `font-palette`):

```html
<p class="aviso-paletas" hidden>Tu navegador soporta paletas de fuentes</p>
```

```css
@supports font-tech(palettes) {
  .aviso-paletas {
    display: block;
  }
}
```

Con `not` se invierte la condición. Esto aplica estilos solo cuando el navegador **no** soporta fuentes de color en formato COLRv1:

```css
@supports not font-tech(color-COLRv1) {
  .emoji-titular {
    font-family: system-ui, sans-serif;
  }
}
```

Algunos valores que acepta: `color-COLRv0`, `color-COLRv1`, `color-SVG`, `color-sbix`, `color-CBDT`, `variations`, `palettes`, `incremental` y `features-opentype`, `features-aat` o `features-graphite`.

## font-format()

Funciona igual, pero con el formato del archivo de fuente:

```css
@supports font-format(woff2) {
  .aviso-woff2 {
    display: block;
  }
}
```

Los valores posibles son `collection`, `embedded-opentype`, `opentype`, `svg`, `truetype`, `woff` y `woff2`.

## Cuándo usarlo

El caso más claro son las fuentes de color. Si usas una fuente COLRv1 en titulares o iconos, `@supports not font-tech(color-COLRv1)` te permite cambiar a una fuente monocroma en los navegadores que no sabrían pintarla. Y si tu web tiene un selector de paletas, `@supports not font-tech(palettes)` sirve para ocultarlo donde no tendría ningún efecto.

## En @font-face

Las mismas palabras clave se usan dentro de `@font-face`, en el descriptor `src` con `format()` y `tech()`, para que el navegador descargue solo el archivo que puede usar:

```css
@font-face {
  font-family: "Mi Fuente";
  src:
    url("mi-fuente-color.woff2") format("woff2") tech(color-COLRv1),
    url("mi-fuente.woff2") format("woff2");
}
```

## Soporte

Ambas funciones están disponibles desde Chrome y Edge 108, Firefox 106 y Safari 17 (también en iOS). En un navegador que no las reconoce, la condición entera se evalúa como falsa, así que el bloque `@supports` se ignora sin romper nada. Ojo con combinarlas con `not`: en ese caso un navegador sin soporte de la función sí aplicaría los estilos.

## Fuentes

- [@supports en MDN](https://developer.mozilla.org/es/docs/Web/CSS/@supports)
- [Descriptor src de @font-face en MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face/src), con la lista completa de tecnologías y formatos.
