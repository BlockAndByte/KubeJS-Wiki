---
title: "Cancel a client timeout"
topic_id: core.client.cancel-timeout
kind: guide
folders:
  - client_scripts
examples:
  - core.client.cancel-timeout.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/cancel-timeout.js`

Use an isolated client. This timer example also clears every Painter object.

Run one timer example at a time. These examples reuse the same counter names and Painter object IDs. The final log entry should read `final 0/1/3/0`.

## Syntax

`clearTimeout(cancel)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `cancel` | `cancel` | Timer handle returned when scheduling the timeout. |

Pass the handle returned by `setTimeout`. Read the last field in `final` for the canceled callback count.

## Example

```javascript
// Cancel a client timeout.
let count = 0,
	intervals = 0,
	once = 0,
	blocked = 0
// Start timers at tick 25 and report the counts at tick 85.
ClientEvents.tick(event => {
	count++
	if (count === 25) {
		// Cancel a client timeout.
		var cancel = setTimeout(() => blocked++, Duration.ofMillis(100))
		clearTimeout(cancel)
		// Cancel a client timeout.
		setTimeout(() => once++, Duration.ofMillis(100))
		// Cancel a client timeout.
		var loop = setInterval(() => {
			if (++intervals === 3) clearInterval(loop)
		}, Duration.ofMillis(100))
		var types = [
			'screen_group',
			'rectangle',
			'text',
			'atlas_texture',
			'gradient',
			'item',
			'line'
		]
		console.info(
			'types ' +
				[
					types.filter(t => Painter.make(t) != null).length,
					Painter.make('missing') == null
				].join('/')
		)
		Painter.paint({
			bulk: [
				{ a: { type: 'text', text: 'Oak', x: 3 } },
				{ b: { type: 'rectangle', w: 4, h: 6 } }
			]
		})
	}
	if (count === 40) {
		console.info(
			'objects ' +
				[
					Painter.getObject('a').id,
					Painter.getObject('b').id,
					['a', 'b'].filter(id => Painter.getObject(id) != null).length
				].join('/')
		)
		Painter.paint({ a: { remove: true } })
	}
	if (count === 55) {
		console.info(
			'remove ' +
				[Painter.getObject('a') == null, Painter.getObject('b') != null].join('/')
		)
		Painter.paint({ '*': { remove: true } })
	}
	if (count === 85)
		console.info(
			'final ' +
				[
					['a', 'b'].filter(id => Painter.getObject(id) != null).length,
					once,
					intervals,
					blocked
				].join('/')
		)
})
```

## What it does

A callback scheduled with `setTimeout(callback, Duration.ofMillis(100))` ran once. Passing a second timeout ID to `clearTimeout()` before its deadline prevented that callback.
