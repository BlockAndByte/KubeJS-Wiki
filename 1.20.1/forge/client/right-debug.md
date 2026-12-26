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

`kubejs/client_scripts/right-debug.js`

## Syntax

`event.lines.add(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'Right check'` | Text to display. |

The tick callback enables the debug display. The listener adds one line on the first eligible frame. Press F3 to hide the display afterward.

## Example

```javascript
// Append to the right debug list.
let left = false,
	right = false,
	painted = false,
	updated = false,
	watch = false
// Append a line to the right list once.
ClientEvents.rightDebugInfo(event => {
	if (right || !watch) return
	right = true
	event.lines.add('Right check')
	console.info('right ' + event.lines.contains('Right check'))
})

let ticks = 0
// Start listening after 30 client ticks.
ClientEvents.tick(event => {
	ticks++
	if (ticks === 30) {
		watch = true
		Client.options.renderDebug = true
	}
})
```

## What it does

With debug information enabled, `event.lines.add('Right check')` appended text to the right list. The same callback confirmed the list contained the new line.
