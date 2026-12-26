---
title: "Set a renderer option after resource reload"
topic_id: addon.renderjs.set-a-renderer-option-after-resource-reload
kind: guide
addon_id: renderjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.renderjs.set-a-renderer-option-after-resource-reload.example1
---

Requires [RenderJS Renderjs-neoforge1.21-20240928](overview.md).

Save this in `kubejs/client_scripts/renderjs_set-a-renderer-option-after-resource-reload.js`. Restart Minecraft.

## Syntax

`event.getRenderJSBlockEntityRender(type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `'minecraft:furnace'` | Selects the type to use. |

First [register the furnace renderer](register-a-furnace-renderer.md) in startup scripts and restart the client. `register(type, renderer)` supplies a renderer provider. Use `getRenderJSBlockEntityRender(type)` only with a type registered to a RenderJS renderer.

## Example

```javascript
// Set the distance when the client reloads block entity renderers.
RenderJSClientEvents.blockEntityRenderReloadEvent(event => {
	// Look up the RenderJS renderer registered for the furnace.
	const furnace = event.getRenderJSBlockEntityRender('minecraft:furnace')
	if (furnace) furnace.setViewDistance(52)
})
```

## What it does

The client supplied a renderer context and the furnace renderer returned 52 after resource loading. The example adds no custom geometry. Avoid replacing a renderer that another mod needs.
