---
title: "Detect a painter update"
topic_id: core.client.painter-updated
kind: guide
folders:
  - client_scripts
examples:
  - core.client.painter-updated.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/painter-updated.js`

## Syntax

`ClientEvents.painterUpdated(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ClientEvents.painterUpdated` fires. |

After 30 ticks the listener logs the first Painter update. Send a Painter update from the server after the listener is ready.

## Example

```javascript
// Detect a painter update.
let left = false,
	right = false,
	painted = false,
	updated = false,
	watch = false
// Log the first Painter update after the wait.
ClientEvents.painterUpdated(event => {
	if (!watch || updated) return
	updated = true
	console.info('updated')
})

let ticks = 0
// Start listening after 30 client ticks.
ClientEvents.tick(event => {
	ticks++
	if (ticks === 30) {
		watch = true
	}
})
```

## What it does

A text object sent with `player.paint` on the server triggered the client update listener. Use this event to react to a change in painter data.
