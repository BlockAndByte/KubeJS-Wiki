---
title: Style a window and its controls
topic_id: addon.kubeui.style
kind: reference
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - client_scripts
section: Addons
---

Use these calls on the builder from [the workshop form](kubeui-screens.md). For a text background mode, select the string overload explicitly with `builder['background(java.lang.String)']('dark')`. The shorter call can interpret the string as a texture.

| What you want to do | Calls in argument order |
| --- | --- |
| Set the background | `background(mode)`, `background(texture)`, `windowBackground(texture)` |
| Control movement and window behavior | `draggable()`, `snapToEdges()`, `nonModal()`, `minimizable()` |
| Adjust drawing scale and font | `renderScale(factor)`, `font(fontId)` |
| Configure animation or tick handling | `animated()`, `animated(durationMs)`, `animated(options)`, `onTick(callback)` |
| Size and position an element | `elementSize(width, buttonHeight)`, `grow(weight)`, `absolute(x, y)`, `zIndex(z)` |
| Apply style and alignment | `style(overrides)`, `align(horizontal)` |
| Set padding for all sides, pairs or individual edges | `padding(padding)`, `padding(horizontal, vertical)`, `padding(left, top, right, bottom)` |
| Add a hint or narration | `tooltip(text)`, `tooltipKey(langKey, fallbackText)`, `richTooltip(lines)`, `narration(text)`, `narrationKey(langKey, fallbackText)` |
| Set the permission requirement or sound | `requirePermission(gate)`, `sound(soundId)` |
| Anchor with optional margins | `anchor(preset)`, `anchor(preset, marginX, marginY)` |

These calls set builder state. Enforce permissions again on the server before changing inventory or world data.

## Choose a theme and position

At 60%, the progress bar appeared green with the default theme, blue with the light theme and yellow in high contrast. With the window set to 1100 × 800 and GUI scale 2, a 400-pixel control grew to 500 pixels at 1.25×. Use `top-left` or `bottom-right` for corner anchors. Underscores left the control centered.
