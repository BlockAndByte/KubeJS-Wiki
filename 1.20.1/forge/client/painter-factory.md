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

`kubejs/client_scripts/painter-factory.js`

Run in isolation. The final wildcard removal clears all Painter objects.

## Syntax

`Painter.make(type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `t` | Selects the type to use. |

Pass a registered type name. Compare the returned objects with the missing type.

## Example

```javascript
// Create a Painter object by type.
let count = 0,
	intervals = 0,
	once = 0,
	blocked = 0
// Run the drawing check at the specified client tick.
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

`Painter.make(type)` returned an object for `screen_group`, `rectangle`, `text`, `atlas_texture`, `gradient`, `item` and `line`. The unknown name missing returned null. A separate Painter instance returned no text object before `registerBuiltinObjects()`. After registration it created text, and `clear()` removed the stored label.
