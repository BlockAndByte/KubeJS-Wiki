---
title: "Read time in a command"
topic_id: core.server.command-time
kind: guide
folders:
  - server_scripts
examples:
  - core.server.command-time.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/command-time.js`

One script registers three commands. Use `/testbasic` for numbers and text, `/testtypes` for time and identifiers, and `/testposition` for coordinates. Supply arguments in the order listed in each `add` call.

## Syntax

`A.TIME` converts a time argument into ticks. Read the converted value from the command context.

## Example

```javascript
// Read time in a command.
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
			// Read time in a command.
			const arg = C.argument('a' + i, A[keys[i]].create(event))
			if (i + 1 < keys.length) return arg.then(branch(i + 1))
			return arg.executes(ctx => {
				// Resolve each named argument.
				const values = keys.map((k, j) => {
					try {
						// Read time in a command.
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
	// Read time in a command.
	add('basic', 'INTEGER LONG FLOAT DOUBLE BOOLEAN WORD STRING GREEDY_STRING')
	// Read time in a command.
	add('types', 'RESOURCE_LOCATION TIME UUID COLOR ITEM_SLOT')
	// Read time in a command.
	add('position', 'BLOCK_POS COLUMN_POS ANGLE SWIZZLE ENTITY_ANCHOR ROTATION')
})
```

## What it does

The `TIME` argument converted `3s` into 60 ticks. The same command read `hotbar.3` as slot index three and retained a UUID and a resource location. With a minimum of 10 ticks, the command rejected 9t and accepted 1s as 20 ticks. A registry argument resolved minecraft:apple to the apple item.
