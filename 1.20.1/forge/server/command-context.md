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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/command-context.js`

```javascript
// Check the command registration environment.
ServerEvents.commandRegistry(event => {
	const C = event.commands
	const A = event.arguments
	console.info(
		'CORE1201 side ' +
			[
				event.isForSinglePlayer(),
				event.isForMultiPlayer(),
				event.registry === event.context
			].join('/') +
			' END'
	)
	function add(id, types) {
		const keys = types.split(' ')
		function branch(i) {
			// Check the command registration environment.
			const arg = C.argument('a' + i, A[keys[i]].create(event))
			if (i + 1 < keys.length) return arg.then(branch(i + 1))
			return arg.executes(ctx => {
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
						'CORE1201 position ' +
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
							].join('/') +
							' END'
					)
				} else {
					if (id === 'types') values[3] = values[3].getName()
					console.info('CORE1201 ' + id + ' ' + values.join('/') + ' END')
				}
				return 1
			})
		}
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
