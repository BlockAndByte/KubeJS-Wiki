---
title: "Read a block explosion's cause"
topic_id: core.startup.block-exploded
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-exploded.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/block-exploded.js`

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`event.create(id).resistance(resistance).pickBlock(callback).rightClick(callback).exploded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'target'` | Registry name for the new entry. |
| `resistance` | `0` | Resistance to explosion damage. |
| `pickBlock.callback` | `ctx => { … }` | Selects the stack returned by the pick-block action. |
| `rightClick.callback` | `e => { … }` | Handles a right-click on the registered object. |
| `exploded.callback` | `ctx => { … }` | Handles the explosion affecting this block. |

`.exploded(callback)` supplies the explosion context. Check for missing entities before reading the cause or igniter.

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	event
		.create('target')
		.resistance(0)
		.pickBlock(ctx => ctx.setPickBlockItem('minecraft:diamond_hoe'))
		.rightClick(e =>
			console.info('click ' + e.block.id + '/' + e.facing)
		)
		.exploded(ctx =>
			console.info(
				'blast ' +
					[
						ctx.radius,
						ctx.cause == null,
						ctx.igniter == null,
						ctx.affectedPlayers.size()
					].join('/')
			)
		)
})
```

### Example with optional settings

Replace `event.create('target')` with the following expression. Keep the rest of the chain in place.

`event.create('target').hardness(2).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The `exploded` callback reported a radius of two. The source and igniter were null and the affected player list was empty. The test explosion removed the block.
