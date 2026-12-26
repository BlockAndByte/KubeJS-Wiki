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

## Syntax

`event.lines.add(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'Left check'` | Text to display. |

The tick callback enables the debug display. The listener adds one line on the first eligible frame. Press F3 to hide the display afterward.

## Example

```javascript
// Append to the left debug list.
let left = false,
	right = false,
	painted = false,
	updated = false,
	watch = false
// Append a line to the left list once.
ClientEvents.leftDebugInfo(event => {
	if (left || !watch) return
	left = true
	event.lines.add('Left check')
	console.info('left ' + event.lines.contains('Left check'))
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

With debug information enabled, `event.lines.add('Left check')` appended text to the left list. The same callback confirmed the list contained the new line.
