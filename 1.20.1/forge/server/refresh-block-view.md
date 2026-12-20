---
title: "Read a block after it changes"
topic_id: core.server.refresh-block-view
kind: guide
folders:
  - server_scripts
examples:
  - core.server.refresh-block-view.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/refresh-block-view.js`

```javascript
// Read a block after it changes.
ServerEvents.commandRegistry(event =>
	console.info('mode ' + event.selection)
)
ServerEvents.recipes(event => {
	console.info(
		'functions ' +
			[
				typeof event.vanillaShaped,
				typeof event.vanillaShapeless,
				typeof event.smithingTrim,
				event.smithingTrim === event.recipes.minecraft.smithing_trim
			].join('/')
	)
})
ServerEvents.loaded(event => {
	const level = event.server.overworld()
	// Read a block after it changes.
	const b = level.getBlock(0, 80, 0)
	b.set('minecraft:chest')
	// Read a block after it changes.
	const view = level.getBlock(0, 80, 0)
	const id = view.id
	const chest = view.entity
	b.set('minecraft:stone')
	console.info(
		'stale ' +
			[
				view.minecraftLevel === level,
				id,
				view.id,
				// Read a block after it changes.
				level.getBlock(0, 80, 0).id,
				view.cachedState != null,
				view.cachedEntity != null
			].join('/')
	)
})
```

## What it does

Get the block again after another reference changes it. A previously read block still reported a chest after a second reference replaced it with stone. A fresh lookup at the same coordinates returned stone.
