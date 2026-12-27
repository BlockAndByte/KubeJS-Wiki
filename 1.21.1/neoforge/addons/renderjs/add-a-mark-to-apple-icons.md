---
title: "Add a mark to apple icons"
topic_id: addon.renderjs.add-a-mark-to-apple-icons
kind: guide
addon_id: renderjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.renderjs.add-a-mark-to-apple-icons.example1
---

Requires [RenderJS Renderjs-neoforge1.21-20240928](overview.md).

Save this in `kubejs/client_scripts/renderjs_add-a-mark-to-apple-icons.js`. Restart Minecraft.

## Syntax

`event.register(item, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:apple'` | Item or stack to use. |
| `callback` | `context => { … }` | Handles the selected entry when the registered hook runs. |

`register(item, callback)` targets one item. `register(callback)` receives decorations for all items. Offsets locate the icon on the screen.

## Example

```javascript
// Register a small mark for apples in item slots.
RenderJSClientEvents.registerItemDecorationsEvent(event => {
	// Supply the item ID and a callback for its drawing context.
	event.register('minecraft:apple', context => {
		// Mark the first four pixels at the top of the icon.
		const x = context.xOffset
		// Read the top edge of the slot.
		const y = context.yOffset
		// Supply left X, right X, Y and opaque white.
		context.guiRenderHelper.hLine(x, x + 3, y, -1)
	})
})
```

## What it does

The apple-specific callback ran for an apple and skipped a stick. The unfiltered callback ran for both. With four apples in the first hotbar slot, the screenshot showed a short white line at the upper left of the icon. The count stayed visible at the lower right.
