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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/command-entities.js`

```javascript
// Read entity selectors.
ServerEvents.commandRegistry(event => {
	const C = event.commands
	const A = event.arguments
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
								'CORE1201 blocks ' +
									[
										String(v0.state).includes('axis=x'),
										v1 != null,
										// Read entity selectors.
										v2.createItemStack(1, false).id,
										v3.test(Item.of('minecraft:stick')),
										v3.test(Item.of('minecraft:coal'))
									].join('/') +
									' END'
							)
							return 1
						})
					)
				)
			)
		)
	)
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
								'CORE1201 target ' +
									[v0.type, v1.size(), v2.writeToString(), v3.name].join(
										'/'
									) +
									' END'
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
