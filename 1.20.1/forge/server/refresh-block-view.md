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

## Syntax

`level.getBlock(x, y, z)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x` | `0` | X coordinate. |
| `y` | `80` | Y coordinate. |
| `z` | `0` | Z coordinate. |

`level.getBlock(x, y, z)` obtains a fresh view. Compare it with the wrapper read before replacing the chest.

## Example

```javascript
// Read a block after it changes.
ServerEvents.commandRegistry(event =>
	console.info('mode ' + event.selection)
)
// Inspect recipe helpers during reload.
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
// Compare block views after loading.
ServerEvents.loaded(event => {
	// Select the Overworld.
	const level = event.server.overworld()
	// Read a block after it changes.
	const b = level.getBlock(0, 80, 0)
	b.set('minecraft:chest')
	// Read a block after it changes.
	const view = level.getBlock(0, 80, 0)
	// Cache the original ID.
	const id = view.id
	// Cache the original chest entity.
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
