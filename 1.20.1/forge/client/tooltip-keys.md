---
title: "Read modifier keys in tooltips"
topic_id: core.client.tooltip-keys
kind: guide
folders:
  - client_scripts
examples:
  - core.client.tooltip-keys.example1
---

Save this in `kubejs/client_scripts/tooltip-keys.js`. Restart Minecraft.

## Syntax

`event.addAdvancedToAll(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `(stack,advanced,lines) => { … }` | Edits tooltip lines for every item. |

`event.addAdvancedToAll(callback)` receives each stack, the advanced flag and the tooltip lines. Read modifier keys from the outer event.

## Example

```javascript
// Register item tooltip rules.
ItemEvents.tooltip(event=>{
	// Handle each tooltip with its stack, advanced flag and lines.
	event.addAdvancedToAll((stack,advanced,lines)=>{
		// Append Shift, Ctrl and Alt states in that order.
		lines.add(Text.of('Keys '+[event.isShift(),event.isCtrl(),event.isAlt()].join('/')))
	})
})
```

## What it does

With no modifier keys held, the diamond hoe tooltip displayed `Keys false/false/false` below the shared line.

The shared dynamic tooltip reported false for Shift, Ctrl and Alt on the diamond hoe and stick when no modifier was held.
