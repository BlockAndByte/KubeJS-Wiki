---
title: "Append to the left debug list"
topic_id: core.client.left-debug
kind: guide
folders:
  - client_scripts
examples:
  - core.client.left-debug.example1
---

Load this client script before joining the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/left-debug.js`

```javascript
// Append to the left debug list.
let left = false,
	right = false,
	painted = false,
	updated = false,
	watch = false
ClientEvents.leftDebugInfo(event => {
	if (left || !watch) return
	left = true
	event.lines.add('Left check')
	console.info('CORE1201 left ' + event.lines.contains('Left check') + ' END')
})
```

## What it does

With debug information enabled, `event.lines.add('Left check')` appended text to the left list. The same callback confirmed the list contained the new line.
