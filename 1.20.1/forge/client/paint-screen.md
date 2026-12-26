---
title: "Read screen dimensions"
topic_id: core.client.paint-screen
kind: guide
folders:
  - client_scripts
examples:
  - core.client.paint-screen.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/paint-screen.js`

## Syntax

`ClientEvents.paintScreen(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ClientEvents.paintScreen` fires. |

Read the scaled width and height during a HUD frame between ticks 35 and 80.

## Example

```javascript
// Read screen dimensions.
let ticks = 0
let seen = false
// Check the dimensions on the first eligible HUD frame.
ClientEvents.paintScreen(event => {
	if (ticks < 35 || ticks > 80 || seen || event.inventory) return
	seen = true
	console.info('active ' + (event.width > 0 && event.height > 0))
})

// Advance the counter that enables the HUD check.
ClientEvents.tick(event => {
	ticks++
})
```

## What it does

Read `event.width` and `event.height` in the client listener. Both were positive during ordinary gameplay with the inventory closed and debug view off. This verifies the callback and dimensions only. A manually constructed `PaintEventJS` shared the graphics object and matrix passed to it. Its `width` and `height` were undefined, while the live event supplied both dimensions. The in-game draw route delivered a callback without a screen. Passing an inventory screen to the GUI draw route set `inventory` to true. The callbacks preserved the supplied frame deltas of `0.25` and `0.75`.
