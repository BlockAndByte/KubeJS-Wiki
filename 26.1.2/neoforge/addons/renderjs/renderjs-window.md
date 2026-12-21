---
title: Read the scaled window size
topic_id: addon.renderjs.renderjs-window
kind: guide
addon_id: renderjs
folders:
  - client_scripts
examples:
  - addon.renderjs.renderjs-window.example
section: Addons
---

**Folder** [`kubejs/client_scripts/`](../../client/index.md)

Read the scaled window dimensions in the GUI callback.

## Syntax

Read `event.window.guiScaledWidth` and `event.window.guiScaledHeight` before the GUI draws. These values use GUI units.

## Example

```javascript
// Limit logging to one frame after the player joins.
let windowChecked = false

// Read the scaled window dimensions in the GUI callback.
RenderJSEvents.onGuiPreRender(event => {
	if (windowChecked || !Client.player) return
	windowChecked = true
	// Use GUI units for both measurements.
	const window = event.window
	console.info('Positive GUI size ' + (window.guiScaledWidth > 0 && window.guiScaledHeight > 0))
})
```

## What it does

Both dimensions were positive in the live client. These are scaled GUI units.
