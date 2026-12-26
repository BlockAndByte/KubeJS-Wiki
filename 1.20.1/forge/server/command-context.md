---
title: "Check the command registration environment"
topic_id: core.server.command-context
kind: guide
folders:
  - server_scripts
examples:
  - core.server.command-context.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/command-context.js`

One script registers three commands. Use `/testbasic` for numbers and text, `/testtypes` for time and identifiers, and `/testposition` for coordinates. Supply arguments in the order listed in each `add` call.

## Syntax

`event.isForSinglePlayer()`

`event.isForMultiPlayer()`

`event.isForSinglePlayer()` and `event.isForMultiPlayer()` describe the environment during registration.

## Example

```javascript
// Check the command registration environment.
ServerEvents.commandRegistry(event => {
	// Get the command builders.
	const C = event.commands
	// Access argument types.
	const A = event.arguments
	console.info(
		'side ' +
			[
				// Check integrated registration.
				event.isForSinglePlayer(),
				// Check multiplayer registration.
				event.isForMultiPlayer(),
				event.registry === event.context
			].join('/')
	)
	function add(id, types) {
		// Split the ordered argument types.
		const keys = types.split(' ')
		function branch(i) {
			// Check the command registration environment.
			const arg = C.argument('a' + i, A[keys[i]].create(event))
			if (i + 1 < keys.length) return arg.then(branch(i + 1))
			return arg.executes(ctx => {
				// Resolve each named argument.
				const values = keys.map((k, j) => {
					try {
						// Check the command registration environment.
						return A[k].getResult(ctx, 'a' + j)
					} catch (e) {
						console.info('argument error ' + k + ' ' + e)
						throw e
					}
				})
				if (id === 'position') {
					var pos = values[0]
					var col = values[1]
					console.info('args ' + values.length)
					console.info(
						'position ' +
							[
								pos.x,
								pos.y,
								pos.z,
								col.x(),
								col.z(),
								Number(values[2]),
								values[3].size(),
								values[4].name(),
								values[5] != null
							].join('/')
					)
				} else {
					if (id === 'types') values[3] = values[3].getName()
					console.info('' + id + ' ' + values.join('/'))
				}
				return 1
			})
		}
		// Register the assembled command.
		event.register(C.literal('test' + id).then(branch(0)))
	}
	// Check the command registration environment.
	add('basic', 'INTEGER LONG FLOAT DOUBLE BOOLEAN WORD STRING GREEDY_STRING')
	// Check the command registration environment.
	add('types', 'RESOURCE_LOCATION TIME UUID COLOR ITEM_SLOT')
	// Check the command registration environment.
	add('position', 'BLOCK_POS COLUMN_POS ANGLE SWIZZLE ENTITY_ANCHOR ROTATION')
})
```

## What it does

The dedicated server reported false for `event.isForSinglePlayer()` and true for `event.isForMultiPlayer()`. Its `registry` property exposed the same command build context as `context`. In the single-player test, the server player and server level both ran plain and silent commands as the player. All four calls returned the handler’s result of three.
