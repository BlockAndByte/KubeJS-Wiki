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
	console.info('left ' + event.lines.contains('Left check'))
})
```

## What it does

With debug information enabled, `event.lines.add('Left check')` appended text to the left list. The same callback confirmed the list contained the new line.
