---
title: "Append to the right debug list"
topic_id: core.client.right-debug
kind: guide
folders:
  - client_scripts
examples:
  - core.client.right-debug.example1
---

Load this client script before joining the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/right-debug.js`

```javascript
// Append to the right debug list.
let left = false,
	right = false,
	painted = false,
	updated = false,
	watch = false
ClientEvents.rightDebugInfo(event => {
	if (right || !watch) return
	right = true
	event.lines.add('Right check')
	console.info('CORE1201 right ' + event.lines.contains('Right check') + ' END')
})
```

## What it does

With debug information enabled, `event.lines.add('Right check')` appended text to the right list. The same callback confirmed the list contained the new line.
