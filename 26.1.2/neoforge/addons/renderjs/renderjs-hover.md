---
title: Check for a hovered stack
topic_id: addon.renderjs.renderjs-hover
kind: guide
addon_id: renderjs
folders:
  - client_scripts
examples:
  - addon.renderjs.renderjs-hover.example
section: Addons
---

**Folder** [`kubejs/client_scripts/`](../../client/index.md)

Check for a hovered item while no screen is open.

## Syntax

Read `RenderJSUtil.hoveredItemStack` on the first eligible frame with no screen open. This example checks the empty state.

## Example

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
