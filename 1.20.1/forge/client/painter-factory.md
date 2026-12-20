---
title: "Create a Painter object by type"
topic_id: core.client.painter-factory
kind: guide
folders:
  - client_scripts
examples:
  - core.client.painter-factory.example1
---

Load this client script before joining the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/painter-factory.js`

```javascript
// Create a Painter object by type.
let count = 0,
	intervals = 0,
	once = 0,
	blocked = 0
ClientEvents.tick(event => {
	count++
	if (count === 25) {
		// Create a Painter object by type.
		var cancel = setTimeout(() => blocked++, Duration.ofMillis(100))
		clearTimeout(cancel)
		// Create a Painter object by type.
		setTimeout(() => once++, Duration.ofMillis(100))
		// Create a Painter object by type.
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

`Painter.make(type)` returned an object for `screen_group`, `rectangle`, `text`, `atlas_texture`, `gradient`, `item` and `line`. The unknown name missing returned null. A separate Painter instance returned no text object before `registerBuiltinObjects()`. After registration it created text, and `clear()` removed the stored label.
