---
title: "RIP styled-components: 2016–2025 💅"
description: "styled-components entró en mantenimiento en 2025 y en 2026 ha vuelto a publicar versiones, con soporte para server components. A mí sigue sin convencerme."
pubDate: 2025-04-14
updatedDate: 2026-12-08
tags:
  - JavaScript
  - Tools
relatedPosts:
  - "creando-un-clon-de-hacker-news-con-alpinejs-y-tailwind-css"
  - "bordes-con-degradado-css"
ogImage: "https://baumannzone-dev-og.vercel.app/api/og?title=RIP%20styled-components%3A%202016%E2%80%932025%20%F0%9F%92%85&tags=JavaScript,Tools"
---

> **Actualización (diciembre de 2026):** styled-components ya no está parado. En marzo de 2026, Evan Jacobs anunció que había conseguido que funcione con server components, y desde entonces ha seguido publicando versiones (la 6.7.0 es de noviembre). El resto del post es de abril de 2025, salvo el último apartado, que he revisado.

**Styled-components**, esa pequeña gran herramienta que alguna vez se sintió como magia en React, fue enviada oficialmente al _modo maintenance_ el 17 de marzo de 2025.

Sonaba a fin del soporte. No del todo inesperado. Algunos lo usaron, otros lo amaron. Yo solo lo toleré.

Sin anuncios rimbombantes ni despedidas grandilocuentes. Solo una nota y la desaparición del botón de donaciones.

## ¿Por qué acabó en mantenimiento?

- React cambió las reglas del juego y dejó a styled-components sin terreno donde jugar.
- La moda `CSS-in-JS` se fue con la misma velocidad con la que llegó. Tailwind, PostCSS y los CSS modules dijeron "hola" con gran acogida.
- El maintainer principal (Evan Jacobs) lleva años sin usarlo en producción: sin uso activo, no hay contexto real, ni urgencia, ni ganas. Y eso se nota.

No hay odio aquí. Tal vez fue útil en su momento, pero ese momento ya pasó.

## La verdad

Sinceramente, nunca me convenció. Siempre me pareció un poco forzado, una solución elegante a un problema creado por el propio ecosistema.

```javascript
const FancyButton = styled.button`
  background-color: ${(props) => (props.primary ? "blue" : "red")};
  color: white;
  padding: 10px 20px;
  border-radius: 5px;
`;
```

```jsx
<FancyButton primary>Click me</FancyButton>
```

✨ Eso sí, fue el uso más creativo de las `template literals` que existió en el momento. Convirtieron un simple `string` multi-línea en un pequeño motor de estilos dinámicos, donde podías interpolar props, condiciones y CSS (y estaba lleno de ternarios).

## Cuando mantener deja de tener sentido

Por otro lado, pobre _quantizor_. Mantener un proyecto open source grande, con miles de usuarios y expectativas constantes, sin usarlo ya en tu día a día... es una receta para el agotamiento.

Lo sorprendente no es que haya entrado en maintenance mode, lo sorprendente es que haya aguantado tanto. Hacer esto sin motivación ni contexto real de uso es simplemente abrumador.

### RIP styled-components

Descansa tranquilo en `node_modules`. Te lo mereces (creo).

## ¿Y ahora qué?

Para un proyecto nuevo sigo sin elegir styled-components: nunca me convenció, y eso no cambia porque haya versiones nuevas.

Si ya lo tienes en tu proyecto, no hace falta que migres con prisas. Actualiza a la última 6.x y plantéate el cambio si tienes otros motivos.

## Fuentes

- [Thank you](https://opencollective.com/styled-components/updates/thank-you), la nota de Evan Jacobs del 17 de marzo de 2025 que anunció el modo mantenimiento.
- [A Whole New World](https://opencollective.com/styled-components/updates/a-whole-new-world), del 27 de marzo de 2026, sobre el soporte para server components.
