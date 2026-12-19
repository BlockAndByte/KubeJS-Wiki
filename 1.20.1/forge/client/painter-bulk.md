---
title: "Submit multiple Painter updates"
topic_id: core.client.painter-bulk
kind: guide
folders:
  - client_scripts
examples:
  - core.client.painter-bulk.example1
---

Load this client script before joining the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/painter-bulk.js`

```javascript
// Submit multiple Painter updates.
let count = 0,
	intervals = 0,
	once = 0,
	blocked = 0
ClientEvents.tick(event => {
	count++
	if (count === 25) {
		// Submit multiple Painter updates.
		var cancel = setTimeout(() => blocked++, Duration.ofMillis(100))
		clearTimeout(cancel)
		// Submit multiple Painter updates.
		setTimeout(() => once++, Duration.ofMillis(100))
		// Submit multiple Painter updates.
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

The bulk array in `Painter.paint({bulk: [{a: {type: 'text', text: 'Oak'}}, {b: {type: 'rectangle', w: 4, h: 6}}]})` created two objects. Use `Painter.getObject(id)` to retrieve either by ID.
