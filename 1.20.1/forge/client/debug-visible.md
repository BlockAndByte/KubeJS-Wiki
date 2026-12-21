---
title: "Check whether debug information is visible"
topic_id: core.client.debug-visible
kind: guide
folders:
  - client_scripts
examples:
  - core.client.debug-visible.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/debug-visible.js`

## Syntax

`event.getShowDebug()`

Read the visibility flag from the left debug information event. The script enables the debug display after 30 ticks. Press F3 to hide it afterward.

## Example

```javascript
// Check whether debug information is visible.
let ticks = 0
let captured = false
// Read the flag on the first eligible frame.
ClientEvents.leftDebugInfo(event => {
	if (ticks < 30 || captured) return
	captured = true
	console.info('debug ' + event.getShowDebug())
})

// Enable the overlay so the debug listener can run.
ClientEvents.tick(event => {
	ticks++
	if (ticks === 30) Client.options.renderDebug = true
})
```

## What it does

With the debug overlay enabled, `event.getShowDebug()` returned true in the left debug information callback. A test debug event returned a mutable line list and a Boolean visibility flag. In the same client, the client event returned the active player.
