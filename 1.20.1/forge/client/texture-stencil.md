---
title: "Recolor a texture with a stencil"
topic_id: core.client.texture-stencil
kind: guide
folders:
  - client_scripts
examples:
  - core.client.texture-stencil.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/texture-stencil.js`

## Syntax

`event.stencil(target, source, colors)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'kubejs:item/sample'` | Resource path of the generated texture. |
| `source` | `'sample'` | Source image used to create the stencil. |
| `colors` | `{ '#ff0000': '#00ff00' }` | Colours used by the stencil. |

`event.stencil(target, source, colors)` writes a texture from a named stencil. Each map key is an original color and its value is the replacement.

## Example

```javascript
// Recolor a texture with a stencil.
ClientEvents.highPriorityAssets(event => {
	// Recolor a texture with a stencil.
	event.stencil('kubejs:item/sample', 'sample', { '#ff0000': '#00ff00' })
})
```

## What it does

The call `event.stencil('kubejs:item/sample', 'sample', {'#ff0000':'#00ff00'})` takes the target texture ID, source stencil name and replacement color map. With a PNG at `kubejs/assets/kubejs/textures/stencil/sample.png`, the client generated a texture at `kubejs:textures/item/sample.png`. Red became green. Blue and transparency were preserved. Calling `event.generator.stencil()` directly replaced red with yellow in a second image while preserving blue and transparent pixels.
