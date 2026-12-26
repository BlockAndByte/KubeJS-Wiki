---
title: "Set a block entity renderer’s view distance"
topic_id: addon.renderjs.set-a-block-entity-renderer-s-view-distance
kind: guide
addon_id: renderjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.renderjs.set-a-block-entity-renderer-s-view-distance.example1
---

Requires [RenderJS Renderjs-neoforge1.21-20240928](overview.md).

Save this in `kubejs/client_scripts/renderjs_set-a-block-entity-renderer-s-view-distance.js`. Restart Minecraft.

## Syntax

`sampleRenderer.setViewDistance(blocks)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `blocks` | `48` | Maximum viewing distance in blocks. |

`setViewDistance(blocks)` sets the renderer’s view distance. Read it with `viewDistance`.

## Example

```javascript
// Create a renderer to check its distance setting.
const sampleRenderer = RenderJSBlockEntityRenderer.create()
sampleRenderer.setViewDistance(48)
console.info('View distance: ' + sampleRenderer.viewDistance)
```

## What it does

The renderer returned 48 after configuration. This example creates a standalone renderer. It does not replace a block’s existing renderer.
