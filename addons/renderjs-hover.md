---
layout: wiki
title: "Check for a hovered stack"
section: Addons
---

**Folder** [`kubejs/client_scripts/`](../client/index.md)

Check for a hovered item while no screen is open.

```javascript
// Limit logging to one frame after the player joins.
let hoverChecked = false

// Check for a hovered item while no screen is open.
RenderJSEvents.onGuiPostRender(event => {
	if (hoverChecked || !Client.player || Client.screen) return
	hoverChecked = true
	// Read the current hover result.
	const stack = RenderJSUtil.hoveredItemStack
	console.info('Empty hover ' + stack.empty)
})
```

## What it does

The helper returned an empty stack outside a menu.
