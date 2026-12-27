---
title: "Read an item argument"
topic_id: core.server.command-item
kind: guide
folders:
  - server_scripts
examples:
  - core.server.command-item.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/command-item.js`

Use `/probeblocks` for the block and item arguments. `/probetarget` takes a single entity, an entity selection, a particle and an existing scoreboard objective.

Run this example by itself. Other examples register the same command. With permission to use selectors, run `/scoreboard objectives add orchard dummy` once, then `/probetarget @s @a minecraft:flame orchard`. With one player online the log showed `target minecraft:player/1/minecraft:flame/orchard`.

## Syntax

`A.ITEM_STACK` parses a stack argument. The following predicate checks a candidate item.

## Example

```javascript
// Read an item argument.
ServerEvents.commandRegistry(event => {
	// Get command builders.
	const C = event.commands
	// Get the argument helpers.
	const A = event.arguments
	// Parse blocks and items.
	event.register(
		C.literal('probeblocks').then(
			// Read an item argument.
			C.argument('val0', A.BLOCK_STATE.create(event)).then(
				// Read an item argument.
				C.argument('val1', A.BLOCK_PREDICATE.create(event)).then(
					// Read an item argument.
					C.argument('val2', A.ITEM_STACK.create(event)).then(
						// Read an item argument.
						C.argument('val3', A.ITEM_PREDICATE.create(event)).executes(ctx => {
							// Read an item argument.
							const v0 = A.BLOCK_STATE.getResult(ctx, 'val0')
							// Read an item argument.
							const v1 = A.BLOCK_PREDICATE.getResult(ctx, 'val1')
							// Read an item argument.
							const v2 = A.ITEM_STACK.getResult(ctx, 'val2')
							// Read an item argument.
							const v3 = A.ITEM_PREDICATE.getResult(ctx, 'val3')
							console.info(
								'blocks ' +
									[
										String(v0.state).includes('axis=x'),
										v1 != null,
										// Read an item argument.
										v2.createItemStack(1, false).id,
										v3.test(Item.of('minecraft:stick')),
										v3.test(Item.of('minecraft:coal'))
									].join('/')
							)
							return 1
						})
					)
				)
			)
		)
	)
	// Parse selectors and a particle.
	event.register(
		C.literal('probetarget').then(
			// Read an item argument.
			C.argument('val0', A.ENTITY.create(event)).then(
				// Read an item argument.
				C.argument('val1', A.ENTITIES.create(event)).then(
					// Read an item argument.
					C.argument('val2', A.PARTICLE.create(event)).then(
						// Read an item argument.
						C.argument('val3', A.OBJECTIVE.create(event)).executes(ctx => {
							// Read an item argument.
							const v0 = A.ENTITY.getResult(ctx, 'val0')
							// Read an item argument.
							const v1 = A.ENTITIES.getResult(ctx, 'val1')
							// Read an item argument.
							const v2 = A.PARTICLE.getResult(ctx, 'val2')
							// Read an item argument.
							const v3 = A.OBJECTIVE.getResult(ctx, 'val3')
							console.info(
								'target ' +
									[v0.type, v1.size(), v2.writeToString(), v3.name].join(
										'/'
									)
							)
							return 1
						})
					)
				)
			)
		)
	)
})
```

## What it does

The `ITEM_STACK` wrapper returned a stack input that produced a diamond hoe with `createItemStack(1, false)`. The `ITEM_PREDICATE` wrapper matched a stick and rejected coal.
