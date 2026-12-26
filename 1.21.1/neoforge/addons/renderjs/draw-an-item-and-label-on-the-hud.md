---
title: "Draw an item and label on the HUD"
topic_id: addon.renderjs.draw-an-item-and-label-on-the-hud
kind: guide
addon_id: renderjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.renderjs.draw-an-item-and-label-on-the-hud.example1
---

Requires [RenderJS Renderjs-neoforge1.21-20240928](overview.md).

Save this in `kubejs/client_scripts/renderjs_draw-an-item-and-label-on-the-hud.js`. Restart Minecraft.

## Syntax

`renderItem(stack, x, y)` draws an item. `drawString(font, text, x, y, color, shadow)` draws a label using the client font.

## Example

```javascript
// Draw an item and a label in the upper left after the HUD.
RenderJSClientEvents.renderGuiEvent(event => {
	// Run once per rendered HUD frame.
	event.post(frame => {
		if (!event.client.player) return
		// Use the current frame’s drawing helper.
		const painter = event.guiRenderHelper
		// Set the item, left edge and top edge.
		painter.renderItem(Item.of('minecraft:apple'), 8, 8)
		// Set the font, label, X, Y, color and shadow.
		painter.drawString(event.client.font, Text.of('Apple'), 28, 12, -1, true)
	})
})
```

## What it does

The HUD callback ran with a player present. Both text calls returned positions beyond the starting X coordinate. The check did not compare rendered pixels.
