---
title: "Remove a Painter object by ID"
topic_id: core.client.painter-remove
kind: guide
folders:
  - client_scripts
examples:
  - core.client.painter-remove.example1
---

Load this client script before joining the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/painter-remove.js`

```javascript
// Remove a Painter object by ID.
let count = 0,
	intervals = 0,
	once = 0,
	blocked = 0
ClientEvents.tick(event => {
	count++
	if (count === 25) {
		// Remove a Painter object by ID.
		var cancel = setTimeout(() => blocked++, Duration.ofMillis(100))
		clearTimeout(cancel)
		// Remove a Painter object by ID.
		setTimeout(() => once++, Duration.ofMillis(100))
		// Remove a Painter object by ID.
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

`Painter.paint({a: {remove: true}})` removed the text object a and left rectangle b in place. The wildcard update `Painter.paint({'*': {remove: true}})` cleared the remaining object. Check the object ID with `String(object.id) === 'first'` before removing the object. A player paint call on the client placed one label and a server call placed another. Removing the local label left the server label in place. A later server call removed that remaining label.

## Issues

Both `PainterObject.checkSpecialEquality` and `ScreenPainterObject.checkSpecialEquality` returned true when the object named `first` was compared with the string `second`. Comparing the two objects directly or checking their ID strings told them apart.
