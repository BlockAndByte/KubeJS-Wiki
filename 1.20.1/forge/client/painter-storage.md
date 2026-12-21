---
title: "Keep Painter objects in a separate collection"
topic_id: core.client.painter-storage
kind: guide
folders:
  - client_scripts
examples:
  - core.client.painter-storage.example1
---

> Use an isolated test world.

Load this client script before joining the test world.

`kubejs/client_scripts/painter-storage.js`

## Syntax

`new Store(Painter)`

Create a separate object store and use `createScreenObjects()` to inspect its contents.

## Example

```javascript
// Keep Painter objects in a separate collection.
let ticks = 0
// Run the drawing check at the specified client tick.
ClientEvents.tick(event => {
	if (++ticks === 23) {
		var Store = Java.loadClass(
			'dev.latvian.mods.kubejs.client.painter.PainterObjectStorage'
		)
		var s = new Store(Painter)
		s.handle(
			NBT.compoundTag({
				tile: { type: 'rectangle', x: 10, w: 8, h: 8 },
				label: { type: 'text', text: 'Oak' }
			})
		)
		var before = s.createScreenObjects()
		var tile = s.getObject('tile')
		tile.update(NBT.compoundTag({ moveX: 4, expandW: 2 }))
		console.info(
			'local ' +
				[
					before.length,
					tile.x.getInt(Painter),
					tile.w.getInt(Painter),
					Painter.getObject('tile') == null
				].join('/')
		)
		s.remove('tile')
		var after = s.createScreenObjects()
		s.clear()
		console.info(
			'snapshot ' +
				[
					before.length,
					after.length,
					after[0].id,
					s.createScreenObjects().length,
					s.getObjects().size()
				].join('/')
		)
	}
})
```

## What it does

A PainterObjectStorage created for the current Painter kept its objects separate from the main display. Its createScreenObjects method returned an array of the current objects. The array kept its length after entries were removed from the collection. The `ALWAYS` mode allowed both views. `GUI` and `INGAME` each allowed only their own view. Two objects with the same ID compared equal even when their types differed.

## Issues

> In this build, `specialEquals("different", false)` returned true for an object named `tile`. Compare the ID directly when checking a name.
