# DESIGN.md — Portafolio Denuar Ramos

**Dirección: informe técnico.** El sitio se lee como un reporte de evaluación:
texto editorial, números en monoespaciada, reglas finas en vez de tarjetas,
etiquetas en el margen izquierdo. El diseño respalda el mensaje: *construyo
sistemas de IA y datos y mido si funcionan.* Sin glows, sin degradados, sin
tarjetas con íconos de colores.

Las variables viven en `app/globals.css`; los componentes usan solo los nombres.

## Color

Un neutro cálido (papel), un único color primario (cobre, heredado del sitio
anterior) y un color de "ok" para deltas medidos. Claro por defecto; oscuro
por `prefers-color-scheme` o con el botón de tema (`data-theme` en `<html>`).

| Token | Claro | Oscuro | Rol |
|---|---|---|---|
| `--bg` | `#f6f5f1` | `#121110` | Fondo de página |
| `--surface` | `#ffffff` | `#1a1917` | Bloques destacados (tabla de resultados, proyecto principal) |
| `--text` | `#1a1916` | `#ece8df` | Títulos y texto principal |
| `--text-2` | `#4f4c45` | `#b3ada1` | Párrafos secundarios |
| `--muted` | `#6b675e` | `#8f897d` | Metadatos, fechas, etiquetas (≥ 4.5:1 en ambos temas) |
| `--rule` | `#dcd8cd` | `#2e2c28` | Reglas y bordes |
| `--primary` | `#a84c08` | `#f0893a` | Enlaces, botón principal, número de sección |
| `--on-primary` | `#ffffff` | `#121110` | Texto sobre botón principal |
| `--ok` | `#2f7a4b` | `#6cc08b` | Mejoras medidas (43% → **91%**) |

Prohibido: más colores de acento, colores por categoría, degradados.

## Tipografía

- **Newsreader** (serif editorial): títulos y texto corrido.
- **IBM Plex Mono**: números, métricas, fechas, etiquetas de sección, stack.

| Token | Tamaño / interlineado | Uso |
|---|---|---|
| `--fs-display` | clamp(2.25rem, 5vw, 3.5rem) / 1.05, 500 | Titular del hero |
| `--fs-h2` | 1.75rem / 1.2, 500 | Título de sección |
| `--fs-h3` | 1.25rem / 1.3, 600 | Cargo, nombre de proyecto |
| `--fs-body` | 1.0625rem (17px) / 1.6 | Texto corrido |
| `--fs-small` | 0.9375rem / 1.5 | Descripciones secundarias |
| `--fs-mono` | 0.8125rem / 1.5 | Metadatos y etiquetas (mono) |
| `--fs-metric` | 2rem / 1, mono 500 | Cifras de resultados |

Ancho de lectura máximo 68ch.

## Espaciado y layout

Escala de 4px: 4, 8, 12, 16, 24, 32, 48, 64, 96. Secciones separadas por 96px
(64px en móvil) y una regla de 1px. Contenedor de 1080px con una rejilla de dos
columnas en escritorio: **margen de 200px** para la etiqueta de sección
(`§ 02 Experiencia`) y la fecha, y contenido a la derecha. En < 768px se apila.

## Forma y profundidad

Radio: `--radius` 4px (botones, bloques), foto 2px. Sin sombras: la
profundidad se marca con `--surface` y `--rule`.

## Componentes

- **Botón primario**: fondo `--primary`, texto `--on-primary`, mono 13px, 4px de radio.
- **Botón secundario**: borde `--rule`, texto `--text`; en hover el borde pasa a `--primary`.
- **Enlace**: `--primary`, subrayado de 1px con offset 3px.
- **Foco**: contorno de 2px `--primary` con 2px de offset en todo lo interactivo.
- **Tabla de resultados**: filas con cifra mono grande, descripción y contexto en `--muted`.
- **Entrada de experiencia**: la fecha va en el margen, el cargo en h3 y los logros en lista con guion.
- **Navegación**: barra superior fija con nombre, enlaces de sección (en móvil, scroll horizontal), CV y tema.

## Imágenes e íconos

Íconos: Tabler, trazo 1.5, solo en botones y enlaces de contacto. La foto va
pequeña (112px), rectangular y sin efectos. No hay ilustraciones.

## Movimiento

Solo transiciones de color o borde (150ms). No se anima la entrada del
contenido: todo es visible desde el HTML del servidor.
