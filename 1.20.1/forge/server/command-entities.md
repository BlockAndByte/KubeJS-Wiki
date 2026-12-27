---
title: "Read entity selectors"
topic_id: core.server.command-entities
kind: guide
folders:
  - server_scripts
examples:
  - core.server.command-entities.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/command-entities.js`

Use `/probeblocks` for the block and item arguments. `/probetarget` takes a single entity, an entity selection, a particle and an existing scoreboard objective.

Run this example by itself. Other examples register the same command. With permission to use selectors, run `/scoreboard objectives add orchard dummy` once, then `/probetarget @s @a minecraft:flame orchard`. With one player online the log showed `target minecraft:player/1/minecraft:flame/orchard`.

## Syntax

`A.ENTITY` requires one entity. Use `A.ENTITIES` to accept several.

## Example

```javascript
// Read entity selectors.
ServerEvents.commandRegistry(event => {
	// Get command builders.
	const C = event.commands
	// Get the argument helpers.
	const A = event.arguments
	// Parse blocks and items.
	event.register(
		C.literal('probeblocks').then(
			// Read entity selectors.
			C.argument('val0', A.BLOCK_STATE.create(event)).then(
				// Read entity selectors.
				C.argument('val1', A.BLOCK_PREDICATE.create(event)).then(
					// Read entity selectors.
					C.argument('val2', A.ITEM_STACK.create(event)).then(
						// Read entity selectors.
						C.argument('val3', A.ITEM_PREDICATE.create(event)).executes(ctx => {
							// Read entity selectors.
							const v0 = A.BLOCK_STATE.getResult(ctx, 'val0')
							// Read entity selectors.
							const v1 = A.BLOCK_PREDICATE.getResult(ctx, 'val1')
							// Read entity selectors.
							const v2 = A.ITEM_STACK.getResult(ctx, 'val2')
							// Read entity selectors.
							const v3 = A.ITEM_PREDICATE.getResult(ctx, 'val3')
							console.info(
								'blocks ' +
									[
										String(v0.state).includes('axis=x'),
										v1 != null,
										// Read entity selectors.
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
			// Read entity selectors.
			C.argument('val0', A.ENTITY.create(event)).then(
				// Read entity selectors.
				C.argument('val1', A.ENTITIES.create(event)).then(
					// Read entity selectors.
					C.argument('val2', A.PARTICLE.create(event)).then(
						// Read entity selectors.
						C.argument('val3', A.OBJECTIVE.create(event)).executes(ctx => {
							// Read entity selectors.
							const v0 = A.ENTITY.getResult(ctx, 'val0')
							// Read entity selectors.
							const v1 = A.ENTITIES.getResult(ctx, 'val1')
							// Read entity selectors.
							const v2 = A.PARTICLE.getResult(ctx, 'val2')
							// Read entity selectors.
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

With two pigs present, the `ENTITY` argument accepted `@e[type=minecraft:pig,limit=1]` and returned a pig. The `ENTITIES` argument returned both pigs for `@e[type=minecraft:pig]`.
