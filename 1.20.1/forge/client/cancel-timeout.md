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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/cancel-timeout.js`

```javascript
// Cancel a client timeout.
let count = 0,
	intervals = 0,
	once = 0,
	blocked = 0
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
			'CORE1201 types ' +
				[
					types.filter(t => Painter.make(t) != null).length,
					Painter.make('missing') == null
				].join('/') +
				' END'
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
			'CORE1201 objects ' +
				[
					Painter.getObject('a').id,
					Painter.getObject('b').id,
					['a', 'b'].filter(id => Painter.getObject(id) != null).length
				].join('/') +
				' END'
		)
		Painter.paint({ a: { remove: true } })
	}
	if (count === 55) {
		console.info(
			'CORE1201 remove ' +
				[Painter.getObject('a') == null, Painter.getObject('b') != null].join('/') +
				' END'
		)
		Painter.paint({ '*': { remove: true } })
	}
	if (count === 85)
		console.info(
			'CORE1201 final ' +
				[
					['a', 'b'].filter(id => Painter.getObject(id) != null).length,
					once,
					intervals,
					blocked
				].join('/') +
				' END'
		)
})
```

## What it does

A callback scheduled with `setTimeout(callback, Duration.ofMillis(100))` ran once. Passing a second timeout ID to `clearTimeout()` before its deadline prevented that callback.
