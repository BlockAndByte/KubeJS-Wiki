---
title: "Access the current drawing context"
topic_id: core.client.paint-frame-fields
kind: guide
folders:
  - client_scripts
examples:
  - core.client.paint-frame-fields.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/paint-frame-fields.js`

## Syntax

`ClientEvents.paintScreen(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ClientEvents.paintScreen` fires. |

Read the client, font, graphics and drawing buffer from the same event.

## Example

```javascript
// Access the current drawing context.
let tick = 0,
	checked = false
// Compare the current HUD frame with the client.
ClientEvents.paintScreen(event => {
	if (tick < 30 || event.inventory || checked) return
	checked = true
	console.info(
		'paint ' +
			[
				event.mc === Client,
				event.font === Client.font,
				event.matrices === event.graphics.pose(),
				event.buffer === event.tesselator.getBuilder(),
				event.painter === Painter
			].join('/')
	)
	console.info(
		'frame ' +
			[event.delta >= 0, event.delta <= 1, event.screen === Client.screen].join('/')
	)
})

// Advance the counter that enables the HUD check.
ClientEvents.tick(event => {
	++tick
})
```

## What it does

In `ClientEvents.paintScreen`, `event.mc` matched `Client` and `event.font` matched its font. The graphics pose matched `event.matrices`, and `event.tesselator.getBuilder()` matched `event.buffer`. The same frame exposed `Painter`, the current screen and a delta between zero and one.
