<!-- Modified by YueXia-DeLiSha -->

[English](README_en-US.md)丨[简体中文](README.md)丨[繁體中文](README_zh-Hant.md) 丨 Español

> **St Freya** es un fork modificado basado en [Hexo Solitude](https://github.com/everfu/hexo-theme-solitude) (Apache-2.0, Copyright 2024 - Present everfu). Se conservan los avisos originales de copyright, atribución y licencia. Consulta [NOTICE.md](./NOTICE.md), [MODIFICATION_SCOPE.md](./MODIFICATION_SCOPE.md), [NON_COMMERCIAL_NOTICE.md](./NON_COMMERCIAL_NOTICE.md) y [CHANGELOG.md](./CHANGELOG.md).

<div align="center">

<img src="source/img/logo.png" width="120" height="120" alt="St Freya logo" />

# St Freya

Un tema elegante para Hexo basado en Hexo Solitude, con adaptación automática de portadas horizontales / verticales / cuadradas, fondo del sitio y efecto vidrio esmerilado configurables, Pjax, PWA, LaTeX y múltiples sistemas de comentarios.

Diseño original del tema autorizado por [@张洪 Heo](https://github.com/zhheo); este fork personaliza el tema a partir de Solitude.

[![Release](https://img.shields.io/github/v/release/YueXia-DeLiSha/hexo-theme-St-Freya)](https://github.com/YueXia-DeLiSha/hexo-theme-St-Freya/releases)
![license](https://img.shields.io/github/license/YueXia-DeLiSha/hexo-theme-St-Freya?color=FF5531)
[![Stars](https://img.shields.io/github/stars/YueXia-DeLiSha/hexo-theme-St-Freya)](https://github.com/YueXia-DeLiSha/hexo-theme-St-Freya/stargazers)
![hexo version](https://img.shields.io/badge/hexo-7.0.0+-blue?logo=hexo&logoColor=white)
![node version](https://img.shields.io/badge/node-%3E%3D18-white?logo=node.js&logoColor=white)

</div>

<p align="center">
  <img src="source/img/brand/solitude-banner.webp" width="960" height="540" alt="St Freya banner" />
</p>

## Características

- Adaptación automática de portadas horizontal / vertical / cuadrada con altura de tarjeta unificada
- Fondo del sitio y efecto vidrio esmerilado configurables
- Imagen de fondo de la tarjeta de información configurable, sin avatar superpuesto
- Carga diferida de páginas (Pjax), LazyLoad de imágenes, PWA
- Comentarios (Twikoo, Waline, Valine, Artalk, Giscus), con soporte de doble comentario
- Cambio entre modo claro y oscuro
- Lightbox (medium-zoom, fancybox), LaTeX, resumen con IA, resaltado de código
- Páginas especiales: notas breves, equipamiento, herramientas en línea, música, enlaces de amigos, galería, Douban y libro de visitas con danmaku

> Si tienes alguna pregunta, abre un [issue](https://github.com/YueXia-DeLiSha/hexo-theme-St-Freya/issues).

## Instalación y uso

1. Clona el tema en el directorio de temas de tu proyecto Hexo:

   ```bash
   git clone https://github.com/YueXia-DeLiSha/hexo-theme-St-Freya.git themes/st-freya
   ```

   O instala el paquete npm (cuando esté publicado):

   ```bash
   npm i hexo-theme-st-freya
   ```

2. Activa el tema en el `_config.yml` de tu sitio:

   ```yaml
   theme: st-freya
   ```

3. Consulta [_config.yml](./_config.yml) para la configuración del tema y [docs/cover-adapt.md](./docs/cover-adapt.md) para la arquitectura y opciones de las nuevas funciones. Para más configuración básica, revisa la [documentación de Solitude](https://solitude.js.org/).

## API de extensión del navegador

El runtime del navegador usa módulos ES nativos y expone un punto de extensión estable mediante `window.Solitude`:

- `navigate(url)`, `refresh()`, `copy(text)`, `toggleTheme()`
- `loadScript(url, options)`, `loadStyle(url, options)`
- `on(event, handler)` con soporte para `ready`, `beforeNavigate`, `afterNavigate`, `themeChange`

`on` devuelve una función para cancelar la suscripción. Las variables globales heredadas `sco`, `utils`, `pjax`, `GLOBAL_CONFIG` y `PAGE_CONFIG` ya no son APIs públicas; los scripts personalizados deben migrar a `window.Solitude`.

## Copyright y atribución

- Este tema está modificado a partir de [everfu/hexo-theme-solitude](https://github.com/everfu/hexo-theme-solitude). El copyright original pertenece a everfu y se distribuye bajo [Apache-2.0](./LICENSE).
- Diseño original del tema autorizado por [@张洪 Heo](https://github.com/zhheo).
- Las adiciones y modificaciones de este fork están mantenidas por YueXia-DeLiSha. Consulta [NON_COMMERCIAL_NOTICE.md](./NON_COMMERCIAL_NOTICE.md) y [CHANGELOG.md](./CHANGELOG.md).
- Las obras derivadas deben conservar la información de copyright del tema y la atribución `Based on Solitude`.
- Las imágenes de artistas usadas como demostración pertenecen a sus respectivos artistas; las imágenes promocionales oficiales y elementos de miHoYo pertenecen a miHoYo (ver [NOTICE.md](./NOTICE.md)).

[Apache-2.0](./LICENSE) License &copy; 2024-Present [everfu](https://github.com/everfu) (obra original); modificaciones de St Freya &copy; 2026 [YueXia-DeLiSha](https://github.com/YueXia-DeLiSha)
