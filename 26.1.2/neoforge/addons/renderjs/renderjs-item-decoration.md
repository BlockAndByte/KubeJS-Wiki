---
title: Register a diamond hoe decoration
topic_id: addon.renderjs.renderjs-item-decoration
kind: guide
addon_id: renderjs
folders:
  - client_scripts
examples:
  - addon.renderjs.renderjs-item-decoration.example
section: Addons
---

**Folder** [`kubejs/client_scripts/`](../../client/index.md)

Load this client script before starting the game. Display a diamond hoe in your inventory to log the first decoration callback.

## Syntax

In `RenderJSEvents.RegisterItemDecorations`, pass the item and callback to `event.register(item, callback)`. The callback receives the stack through `context.itemStack`.

## Example

```javascript
// Log just one frame for the diamond hoe.
let hoeSeen = false

// Register the item before Minecraft starts drawing inventory slots.
RenderJSEvents.RegisterItemDecorations(event => {
	// Read the item directly because its stack components may still be loading.
	const items = Java.loadClass('net.minecraft.world.item.Items')
	// Listen only for the diamond hoe.
	// Item, decoration renderer.
	event.register(items.DIAMOND_HOE, context => {
		if (hoeSeen) return
		hoeSeen = true
		console.info('Decorating ' + context.itemStack.id)
	})
})
```

## What it does

The callback received a diamond hoe stack during a client decoration call. It logs the item ID once and draws nothing extra. Register the item directly. Creating a stack with `Item.of()` in this event failed during startup because the item components were still loading.
