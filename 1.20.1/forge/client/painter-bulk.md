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

`kubejs/client_scripts/painter-bulk.js`

Run in isolation. The final wildcard removal clears all Painter objects.

## Syntax

`Painter.paint(paint)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `paint` | `{ bulk: [ { a: { type: 'text', text: 'Oak', x: 3 } }, { b: { type: 'rectangle', w: 4, h: 6 } } ] }` | Painter entries and properties to update. |

Pass the named updates in an array. Inspect objects `a` and `b` before removal.

## Example

```javascript
// Submit multiple Painter updates.
let count = 0,
	intervals = 0,
	once = 0,
	blocked = 0
// Run the drawing check at the specified client tick.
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

The bulk array in `Painter.paint({bulk: [{a: {type: 'text', text: 'Oak'}}, {b: {type: 'rectangle', w: 4, h: 6}}]})` created two objects. Use `Painter.getObject(id)` to retrieve either by ID.
