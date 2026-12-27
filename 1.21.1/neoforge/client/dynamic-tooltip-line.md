---
title: "Supply a dynamic tooltip line"
topic_id: core.client.dynamic-tooltip-line
kind: guide
folders:
  - client_scripts
examples:
  - core.client.dynamic-tooltip-line.example1
---

Save this in `kubejs/client_scripts/dynamic-tooltip-line.js`. Restart Minecraft and open a world.

## Syntax

`ItemEvents.dynamicTooltips(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'clock_hint'` | Action name shared with tooltip.dynamic. |
| `callback` | `event => { … }` | Adds text when the tooltip is built. |

## Example

```javascript
// Request a dynamic line for clocks.
ItemEvents.modifyTooltips(event => {
	// Select the clock and attach the named action.
	event.modify('minecraft:clock', tooltip => {
		tooltip.dynamic('clock_hint')
	})
})

// Match the action ID and supply the line when the tooltip is built.
ItemEvents.dynamicTooltips('clock_hint', event => {
	// Append the hint to the clock tooltip.
	event.add([Text.of('Shows the time of day.')])
})
```

For bold gold text with italics turned off, replace `Text.of('Shows the time of day.')` with `Text.of('Shows the time of day.').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The clock shows a line about the time of day. Both callbacks use the same action ID.
