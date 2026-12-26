---
title: "Register a furnace renderer"
topic_id: addon.renderjs.register-a-furnace-renderer
kind: guide
addon_id: renderjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.renderjs.register-a-furnace-renderer.example1
---

Requires [RenderJS Renderjs-neoforge1.21-20240928](overview.md).

Save this in `kubejs/startup_scripts/renderjs_register-a-furnace-renderer.js`. Restart Minecraft.

## Syntax

`event.register(type, renderer)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `'minecraft:furnace'` | Type of entry for which the handler is registered. |
| `renderer` | `renderer` | Renderer associated with this entry. |

This client event requires a startup script. Supply the block entity type and a renderer provider to `register(type, renderer)`.

## Example

```javascript
// Register a renderer for the vanilla furnace block entity.
ClientEvents.blockEntityRendererRegistry(event => {
	// Create a renderer for the distance check.
	const renderer = RenderJSBlockEntityRenderer.create()
	// Leave the normal block model in place without adding a custom drawing.
	renderer.setCustomRender((self, context) => {})
	// Supply the block entity type and its renderer provider.
	event.register('minecraft:furnace', renderer)
})
```

## What it does

The provider received a context and was available to the [client reload callback](set-a-renderer-option-after-resource-reload.md). The empty callback adds no geometry. Use this only if the furnace has no renderer you need to preserve.
