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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/debug-visible.js`

```javascript
// Check whether debug information is visible.
let ticks = 0
let captured = false
ClientEvents.leftDebugInfo(event => {
	if (ticks < 30 || captured) return
	captured = true
	console.info('CORE1201 debug ' + event.getShowDebug() + ' END')
})
```

## What it does

With the debug overlay enabled, `event.getShowDebug()` returned true in the left debug information callback. A test debug event returned a mutable line list and a Boolean visibility flag. In the same client, the client event returned the active player.
